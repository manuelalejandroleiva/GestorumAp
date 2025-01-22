import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DataModel } from "../interfaces/IncidenciasInterface";



export interface IncidenciaInterface {
    search?:string,
    empleadossearch?:string,
    documentaciono?:string,
    incidenciaempleado?:string

}

const initialState: IncidenciaInterface = {
    search:"",
    empleadossearch:"",
    documentaciono:"",
    incidenciaempleado:""


};

const IncidenciasListSlice = createSlice({
    name: "IncidenciaListStore",
    initialState,
    reducers: {
        setIncidenciaList: (state, action: PayloadAction<IncidenciaInterface>) => {

            return {
                ...state,
                ...action.payload,


            };
        },
        resetIncidenciaList: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default IncidenciasListSlice.reducer;

export const { setIncidenciaList, resetIncidenciaList } = IncidenciasListSlice.actions;
