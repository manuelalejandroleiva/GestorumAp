import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DataModel } from "../interfaces/IncidenciasInterface";



export interface IncidenciaFotografiaInterface {
    id?:number,
    incident_type_id?:number
    name:string,
    incidencia:string,
    picture?:string

}

const initialState: IncidenciaFotografiaInterface = {
    id:0,
    incident_type_id:0,
    name:"",
    incidencia:"",
    picture:""

};

const IncidenciasFotografiaSlice = createSlice({
    name: "IncidenciaFotografiaStore",
    initialState,
    reducers: {
        setIncidenciaFotografia: (state, action: PayloadAction<IncidenciaFotografiaInterface>) => {

            return {
                ...state,
                ...action.payload,


            };
        },
        resetIncidenciaFotografia: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default IncidenciasFotografiaSlice.reducer;

export const { setIncidenciaFotografia, resetIncidenciaFotografia } = IncidenciasFotografiaSlice.actions;
