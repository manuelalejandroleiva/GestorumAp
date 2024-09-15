import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MessagePost } from "../interfaces/FacialInterface";



export interface FacialInterface {
  idEmployee?: string
  picture?: string
  name?: string,
  enrolled?:boolean,
  error?: number,

}

const initialState: FacialInterface = {
  idEmployee: "",
  picture: "",
  
  name: "",
  error: 3
};

const facialSlice = createSlice({
  name: "FacialStore",
  initialState,
  reducers: {
    setFacial: (state, action: PayloadAction<FacialInterface>) => {
      return {
        ...state,
        ...action.payload,

      };
    },
    resetFacial: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default facialSlice.reducer;

export const { setFacial, resetFacial } = facialSlice.actions;
