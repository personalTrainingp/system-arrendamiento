import { configureStore } from "@reduxjs/toolkit";
import { ArticuloSlice } from "../pages/GestionComentArticulos/store/ArticulosSlice";
export const store = configureStore({
  reducer: {
    ARTICULO: ArticuloSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
