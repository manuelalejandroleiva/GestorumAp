import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../interfaces/AuthInterfaces";





const initialState: User = {
    active: false,
    auto_check: 0,
    block_imei: false,
    connect: "",
    email: "",
    employee_id: null,
    employee_number: "",
    fullname: "",
    id: 0,
    imei: "",
    photo: ""
};

const userSlice = createSlice({
  name: "UserStore",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetUser: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default userSlice.reducer;

export const { setUser, resetUser } = userSlice.actions;
