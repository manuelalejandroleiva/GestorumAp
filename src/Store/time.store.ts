import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Time {
    reg_entrada_e?: string,
    reg_entrada_s?: string
    reg_descanso_c?: string
    reg_comida?: string
    reg_t_ext_entrada?: string
    reg_t_ext_salida?: string
}

const initialState: Time = {
    reg_entrada_e: "",
    reg_entrada_s: "",
    reg_descanso_c: "",
    reg_comida: "",
    reg_t_ext_entrada: "",
    reg_t_ext_salida: ""
};

const timeSlice = createSlice({
    name: "timeStore",
    initialState,
    reducers: {
        setTIme: (state, action: PayloadAction<Time>) => {
            return {
                ...state,
                ...action.payload,

            };
        },
        resetTime: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default timeSlice.reducer;

export const { setTIme, resetTime } = timeSlice.actions;
