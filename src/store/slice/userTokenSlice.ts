import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserTokenState {
  token: string | null;
  expiresIn: string | null;
}

const initialState: UserTokenState = {
  token: null,
  expiresIn: null,
};

const userTokenSlice = createSlice({
  name: "userToken",
  initialState,
  reducers: {
    setToken(
      state,
      action: PayloadAction<{ token: string; expiresIn: string }>
    ) {
      state.token = action.payload.token;
      state.expiresIn = action.payload.expiresIn;
    },
    clearToken(state) {
      state.token = null;
      state.expiresIn = null;
    },
  },
});

export const { setToken, clearToken } = userTokenSlice.actions;
export default userTokenSlice.reducer;
