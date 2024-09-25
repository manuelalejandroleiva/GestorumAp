import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FacialInterface } from "./facial.store";

type DocumentacionInfo = Pick<FacialInterface, 'idEmployee' | 'picture' | 'name'> & {
    namedocument?: string;
    id?:number
};


const initialState: DocumentacionInfo = {

    idEmployee: "",
    picture: "",
    name: "",
    namedocument: ""

};



const documentacionSlice = createSlice({
    name: "documentacionStore",
    initialState,
    reducers: {
        setDocumentacion: (state, action: PayloadAction<DocumentacionInfo>) => {
            return {
                ...state,
                ...action.payload,

            };
        },
        resetDocumentacion: (state) => {
            return {
                ...initialState,
            };
        },
    },
});



export default documentacionSlice.reducer;

export const { setDocumentacion, resetDocumentacion } = documentacionSlice.actions;



