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
  avatar: string | undefined;
  isAuthenticated: boolean;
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
  avatar: "",
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<Partial<UserState>>) {
      return {
        ...state,
        ...action.payload,
      };
    },

    setToken(
      state,
      action: PayloadAction<{ token: string; expiresIn: string }>
    ) {
      state.token = action.payload.token;
      state.expiresIn = action.payload.expiresIn;
    },

   

    clearState: () => initialState,
  },
});

export const {
  setUser,
  setToken,
  clearState,
} = authSlice.actions;

export default authSlice.reducer;