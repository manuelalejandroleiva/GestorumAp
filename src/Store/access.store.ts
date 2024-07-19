import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Alert {
  access: boolean;
  
}

const initialState: Alert = {
  access:false
};

const accessSlice = createSlice({
  name: "alertStore",
  initialState,
  reducers: {
    setAlert: (state, action: PayloadAction<Alert>) => {
      return {
        ...state,
        ...action.payload,
        access: action.payload.access,
      };
    },
    resetAlert: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default accessSlice.reducer;

export const { setAlert, resetAlert } = accessSlice.actions;
