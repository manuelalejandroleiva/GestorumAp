import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Picture {
  path?: string,
  ref:string


}

const initialState: Picture = {
  path: "",
  ref:""

};

const pictureMarkedSlice = createSlice({
  name: "PictureMarkedStore",
  initialState,
  reducers: {
    setPictureMarked: (state, action: PayloadAction<Picture>) => {
      return {
        ...state,
        ...action.payload,

      };
    },
    resetPicturemarked: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default pictureMarkedSlice.reducer;

export const { setPictureMarked, resetPicturemarked } = pictureMarkedSlice.actions;
