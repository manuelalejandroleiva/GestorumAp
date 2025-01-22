import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Picture {
  path:string[]
  amount:number
  
}

const initialState: Picture = {
    path: [],
    amount:0
};

const pictureSlice = createSlice({
  name: "PictureStore",
  initialState,
  reducers: {
    setPicture: (state, action: PayloadAction<Picture>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetPicture: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default pictureSlice.reducer;

export const { setPicture, resetPicture } = pictureSlice.actions;
