import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DataModel } from "../interfaces/IncidenciasInterface";



export interface IncidenciaInterface {
    incidencia_week?: DataModel
    ;
    incidencia_ccosto?: DataModel,
    incidencia_date?: DataModel

}

const initialState: IncidenciaInterface = {
    incidencia_week: {},
    incidencia_ccosto: {},
    incidencia_date: {}

};

const IncidenciasSlice = createSlice({
    name: "IncidenciaStore",
    initialState,
    reducers: {
        setIncidencia: (state, action: PayloadAction<IncidenciaInterface>) => {

            return {
                ...state,
                ...action.payload,


            };
        },
        resetIncidencia: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default IncidenciasSlice.reducer;

export const { setIncidencia, resetIncidencia } = IncidenciasSlice.actions;
