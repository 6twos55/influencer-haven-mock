import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  verified: string;
  token: string;
  expiresIn: string;
  username: string;
  accountType: string;
}

const initialState: UserState = {
  id: "",
  email: "",
  firstName: "",
  lastName: "",
  verified: "",
  token: "",
  expiresIn: "",
  username: "",
  accountType: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(
      state,
      action: PayloadAction<{
        id?: string;
        email?: string;
        firstName?: string;
        lastName?: string;
        verified?: string;
        token?: string;
        expiresIn?: string;
        username?: string;
        accountType?: string;
      }>
    ) {
      state.id = action.payload.id || "";
      state.email = action.payload.email || "";
      state.firstName = action.payload.firstName || "";
      state.lastName = action.payload.lastName || "";
      state.verified = action.payload.verified || "";
      state.username = action.payload.username || "";
      state.accountType = action.payload.accountType || "";
    },

    setToken(
      state,
      action: PayloadAction<{ token: string; expiresIn: string }>
    ) {
      state.token = action.payload.token;
      state.expiresIn = action.payload.expiresIn;
    },
    clearState(state) {
      state.id = "";
      state.email = "";
      state.firstName = "";
      state.lastName = "";
      state.verified = "";
      state.token = "";
      state.expiresIn = "";
      state.username = "";
      state.accountType = "";
    },
  },
});

export const { setUser, setToken, clearState } = authSlice.actions;

export default authSlice.reducer;
