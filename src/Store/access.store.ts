import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Alert {
  access?: boolean;
  scanned?:boolean,
  active?:boolean
  
}

const initialState: Alert = {
  access:false,
  scanned:false,
  active:false
};

const accessSlice = createSlice({
  name: "alertStore",
  initialState,
  reducers: {
    setScanneds: (state, action: PayloadAction<Alert>) => {
      
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetScanneds: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default accessSlice.reducer;

export const { setScanneds, resetScanneds } = accessSlice.actions;
