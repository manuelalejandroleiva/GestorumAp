import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import accessSlice from './access.store'
import timeSlice from './time.store'
import pictureSlice from './Picture.store'
import userSlice from './user.store'
import facialSlice from './facial.store'
import IncidenciasSlice from './Incidencia.store'
import IncidenciasListSlice from './IncidenciaList.store'
import IncidenciasDataSlice from './IncidenciaData.store'
import RouteSlice from './Route.store'
import DocumentacionSlice from './documentacion.store'
import IncidenciaFotografiaSlice from './Incidenciafotografia.store'
import PictureMarkedSlice from './PictureMarked.store'
import TokenSlice from './token.store'




/**
 * Register all store module.
 */
export const store = configureStore({
  reducer: {
   accessSlice,
   timeSlice,
   pictureSlice,
   userSlice,
   facialSlice,
   IncidenciasSlice,
   IncidenciasListSlice,
   RouteSlice,
   IncidenciasDataSlice,
   DocumentacionSlice,
   IncidenciaFotografiaSlice,
   PictureMarkedSlice,
   TokenSlice
   
  },
  
});

//Export Types
export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;