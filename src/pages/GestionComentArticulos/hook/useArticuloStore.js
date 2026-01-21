import { useState } from "react";
import PTApi from "../../../api/PTApi";
import { useDispatch } from "react-redux";
import {
  onSetDataViewArticulos,
  onSetDataViewItemsSelect,
} from "../store/ArticulosSlice";
export const useArticuloStore = () => {
  const [dataArticulo, setdataArticulo] = useState({});
  const dispatch = useDispatch();
  const obtenerArticulosxEmpresaxZona = async (id_zona) => {
    try {
      const { data } = await PTApi.get(`/articulo/5992/zona/${id_zona}`);
      console.log(data);
      dispatch(onSetDataViewItemsSelect(data?.articulos));
      // setdataZonasConArticulos(agruparPorZona(data?.articulos));
    } catch (error) {
      console.log(error);
    }
  };
  const obtenerArticulosxEmpresa = async () => {
    try {
      const { data } = await PTApi.get("/articulo/5992");
      console.log(data);
      dispatch(onSetDataViewArticulos(data?.articulos));
      // setdataZonasConArticulos(agruparPorZona(data?.articulos));
    } catch (error) {
      console.log(error);
    }
  };
  const putComentario = async (formState, id, id_lugar) => {
    try {
      await PTApi.put(`/articulo/id/${id}`, formState);
      await obtenerArticulosxEmpresaxZona(id_lugar);
    } catch (error) {
      console.log(error);
    }
  };
  const obtenerComentarioxIdArticulo = async (idArticulo) => {
    try {
      const { data } = await PTApi.get(`/articulo/id/${idArticulo}`);
      setdataArticulo(data.articulo);
    } catch (error) {
      console.log(error);
    }
  };
  return {
    dataArticulo,
    obtenerArticulosxEmpresa,
    obtenerArticulosxEmpresaxZona,
    putComentario,
    obtenerComentarioxIdArticulo,
  };
};
