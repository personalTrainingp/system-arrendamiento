import React, { useState } from "react";
import PTApi from "../api/PTApi";

export const useTerminoStore = () => {
  const [dataGeneral, setdataGeneral] = useState([]);

  const obtenerParametroPorEntidadyGrupo = async (entidad, grupo) => {
    try {
      const { data } = await PTApi.get(
        `/parametros/get_params/${entidad}${grupo ? `/${grupo}` : ""}`,
      );
      setdataGeneral(data);
    } catch (error) {
      console.log(error);
    }
  };
  return {
    dataGeneral,
    obtenerParametroPorEntidadyGrupo,
  };
};
