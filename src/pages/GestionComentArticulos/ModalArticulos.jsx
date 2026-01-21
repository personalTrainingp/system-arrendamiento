import { Modal } from 'react-bootstrap'
import { DataTableCR } from '../../components/Data/DataTableCR'
import { NumberFormatMoney } from '../../components/Mask/FormatMoney'
import { ModalComentarioxArticulo } from './ModalComentarioxArticulo'
import { useArticuloStore } from './hook/useArticuloStore'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const ModalArticulos = ({ show, onHide, onOpenComentario, id_zona }) => {
    const { obtenerArticulosxEmpresaxZona } = useArticuloStore()
    const { itemsSelect } = useSelector(e=>e.ARTICULO)
    useEffect(() => {
        if(id_zona!==0){
            obtenerArticulosxEmpresaxZona(id_zona)
        }
    }, [id_zona])
  const columns = [
    {
      id: "id",
      header: "ID",
      accessor: "id",
      width: 100,
      sortable: true,
      render: (row) => <div style={{ width: "100px" }}>{row.id}</div>,
    },
    {
      id: "foto",
      header: "FOTO",
      accessor: "foto",
      sortable: true,
      render: (row) => {
        const ultimaImage = row?.tb_images?.[row?.tb_images?.length - 1];
        return (
          <div style={{ width: "200px" }}>
            <img
              width={200}
              alt=""
              src={`https://archivosluroga.blob.core.windows.net/avatar-articulos/${ultimaImage?.name_image}`}
            />
          </div>
        );
      },
    },
    {
      id: "item",
      header: "ITEM",
      accessor: "item",
      width: 100,
      sortable: true,
      render: (row) => <div style={{ width: "120px" }}>{row.producto}</div>,
    },
    {
      id: "cantidad",
      header: <div className="text-center">CANT.</div>,
      accessor: "cantidad",
      sortable: true,
      render: (row) => <div style={{ width: "70px" }}>{row.cantidad}</div>,
    },
    {
      id: "mano_obra_soles",
      header: (
        <div className="text-center">
          MANO OBRA <br /> SOLES
        </div>
      ),
      accessor: "mano_obra_soles",
      sortable: true,
      render: (row) => (
        <div style={{ width: "70px" }}>
          <NumberFormatMoney amount={row.mano_obra_soles} />
        </div>
      ),
    },
    {
      id: "costo_unitario_soles",
      header: (
        <div className="text-center">
          COSTO UNITARIO <br /> SOLES
        </div>
      ),
      accessor: "costo_unitario_soles",
      sortable: true,
      render: (row) => (
        <div style={{ width: "70px" }}>
          <NumberFormatMoney amount={row.costo_unitario_soles} />
        </div>
      ),
    },
    {
      id: "costo_total_soles",
      header: (
        <div className="text-center">
          COSTO TOTAL <br /> SOLES
        </div>
      ),
      accessor: "costo_total_soles",
      sortable: true,
      render: (row) => (
        <div style={{ width: "70px" }}>
          <NumberFormatMoney amount={(row.costo_unitario_soles || 0) * (row.cantidad || 0)} />
        </div>
      ),
    },
    {
      id: "comentario",
      header: <div className="text-center">comentario</div>,
      accessor: "comentario",
      sortable: true,
      render: (row) => <div style={{ width: "220px" }}>{row.comentario}</div>,
    },
    {
      id: "action",
      header: <div className="text-center"></div>,
      accessor: "",
      sortable: false,
      render: (row) => (
        <div style={{ width: "120px" }}>
          <i
            className="bi bi-eye mx-2 fs-4"
            onClick={(e) => {
              e.stopPropagation();
              console.log("eye", row.id);
            }}
          ></i>

          <i
            className="bi bi-chat-left-dots mx-2 fs-4"
            onClick={(e) => {
              e.stopPropagation();
              onOpenComentario?.(row.id);
            }}
          ></i>
        </div>
      ),
    },
  ];

  return (
    <Modal show={show} onHide={onHide} size="xl" dialogClassName="modal-50rem" centered>
      <Modal.Header closeButton>
        <Modal.Title>ITEMS</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <DataTableCR columns={columns} data={itemsSelect} responsive />
      </Modal.Body>
    </Modal>
  );
}
