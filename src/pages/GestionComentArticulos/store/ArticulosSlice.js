import { createSlice } from "@reduxjs/toolkit";
export const ArticuloSlice = createSlice({
  name: "ARTICULO",
  initialState: {
    dataView: [],
    itemsSelect: [],
  },
  reducers: {
    onSetDataViewArticulos: (state, { payload }) => {
      state.dataView = payload;
    },
    onSetDataViewItemsSelect: (state, { payload }) => {
      state.itemsSelect = payload;
    },
  },
});
export const { onSetDataViewArticulos, onSetDataViewItemsSelect } =
  ArticuloSlice.actions;
