import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DataModel } from "../interfaces/IncidenciasInterface";
import { DataIncidencias } from "../interfaces/IncidentsDepartament";



export interface IncidenciaDataInterface {
    dataIncidencias:DataIncidencias[]
}

const initialState: IncidenciaDataInterface = {
    
    dataIncidencias:[]
};

const IncidenciasDataSlice = createSlice({
    name: "IncidenciaDataStore",
    initialState,
    reducers: {
        setIncidenciaData: (state, action: PayloadAction<IncidenciaDataInterface>) => {

            return {
                ...state,
                ...action.payload,


            };
        },
        resetIncidenciaData: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default IncidenciasDataSlice.reducer;

export const { setIncidenciaData, resetIncidenciaData } = IncidenciasDataSlice.actions;
