import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Picture {
  path: string


}

const initialState: Picture = {
  path: "",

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
