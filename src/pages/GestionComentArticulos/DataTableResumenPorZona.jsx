import React, { useEffect, useState } from 'react'
import { useArticuloStore } from './hook/useArticuloStore'
import { Table } from 'react-bootstrap'
import { NumberFormatMoney } from '../../components/Mask/FormatMoney'
import { ModalArticulos } from './ModalArticulos'
import { useDispatch, useSelector } from 'react-redux'
import { onSetDataViewItemsSelect } from './store/ArticulosSlice'
import { ModalComentarioxArticulo } from './ModalComentarioxArticulo'

export const DataTableResumenPorZona = () => {
    const { obtenerArticulosxEmpresa} = useArticuloStore()
    const { dataView } = useSelector(e=>e.ARTICULO)
    // const [dataItems, setdataItems] = useState({isOpen: false, data: []})
    const dispatch = useDispatch()
    
  // Modal Articulos
  const [modalArticulos, setModalArticulos] = useState({
    isOpen: false,
    data: [],
    zona: null,
    id_lugar: 0
  });

  // Modal Comentario
  const [modalComentario, setModalComentario] = useState({
    isOpen: false,
    id: 0,
  });

  const onOpenModalDataArticulos = (zona) => {
    setModalArticulos({ data: zona?.items || [], isOpen: true, zona, id_lugar: zona.id_lugar });
    dispatch(onSetDataViewItemsSelect(zona?.items || []));
  };

  const onCloseModalArticulos = () => {
    setModalArticulos({ data: [], isOpen: false, zona: null, id_lugar: 0 });
  };

  const onOpenComentario = (idArticulo) => {
    setModalComentario({ id: idArticulo, isOpen: true });
    // opcional: cerrar el modal de artículos mientras comentas
    setModalArticulos((prev) => ({ ...prev, isOpen: false }));
  };

  const onCloseComentario = () => {
    setModalComentario({ id: 0, isOpen: false });
  };

  const onBackToArticulos = () => {
    // si quieres volver a mostrar el modal de artículos al cerrar comentario
    setModalArticulos((prev) => ({ ...prev, isOpen: true }));
  };
    useEffect(() => {
        obtenerArticulosxEmpresa()
    }, [])
  return (
    <div>
        <Table striped className="table" responsive style={{width: '100%'}}>
            <thead>
                <tr>
                    <th>ZONA</th>
                    <th>CANTIDAD</th>
                    <th>ACTIVOS TOTAL SOLES</th>
                    <th>MANO OBRA SOLES</th>
                    <th>INVERSION TOTAL SOLES</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {
                    agruparPorZona(dataView).map(zona=>{
                        return (
                            <tr onClick={()=>onOpenModalDataArticulos(zona)}>
                                <td>{zona.zona}</td>
                                <td>{zona.cantidadTotales}</td>
                                <td><NumberFormatMoney amount={zona.costo_total_soles-zona.mano_obra_total_soles}/></td>
                                <td><NumberFormatMoney amount={zona.mano_obra_total_soles}/></td>
                                <td><NumberFormatMoney amount={zona.costo_total_soles}/></td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </Table>
        
      {/* Modal de Articulos */}
      <ModalArticulos
        show={modalArticulos.isOpen}
        onHide={onCloseModalArticulos}
        data={modalArticulos.data}
        id_zona={modalArticulos.id_lugar}
        onOpenComentario={onOpenComentario}
      />

      {/* Modal de Comentario (afuera, independiente) */}
      <ModalComentarioxArticulo
        id_zona={modalArticulos.id_lugar}
        id={modalComentario.id}
        show={modalComentario.isOpen}
        onHide={() => {
          onCloseComentario();
          onBackToArticulos(); // si no quieres volver, quita esta línea
        }}
      />
        {/* <ModalArticulos onShowModalArticulos={()=>setdataItems({isOpen: true})} show={dataItems.isOpen} onHide={onCloseModalDataArticulos} data={dataItems.data}/> */}
    </div>
  )
}


function agruparPorZona(data = []) {
  const map = {};

  data.forEach((item) => {
    const zona = item?.parametro_lugar_encuentro?.label_param || "SIN ZONA";

    const cantidad = item.cantidad || 0;
    const costoUnitario = item.costo_unitario_soles || 0;
    const manoObra = item.mano_obra_soles || 0;

    const costoTotalItem = costoUnitario * cantidad + manoObra;

    if (!map[zona]) {
      map[zona] = {
        zona,
        items: [],
        id_lugar: item.id_lugar,
        cantidadTotales: 0,
        costo_total_soles: 0,
        mano_obra_total_soles: 0,
      };
    }
    
    map[zona].items.push(item);

    map[zona].cantidadTotales += cantidad;
    map[zona].costo_total_soles += costoTotalItem;
    map[zona].mano_obra_total_soles += manoObra;
  });

  return Object.values(map);
}
