import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface Token {
    token: string

}

const initialState: Token = {
    token: ""
};

const TokenSlice = createSlice({
    name: "TokenStore",
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<Token>) => {
            return {
                ...state,
                ...action.payload,

            };
        },
        resetToken: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default TokenSlice.reducer;

export const { setToken, resetToken } = TokenSlice.actions;
