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
  useCase: string;
  influencerSet: string;
  regularProfile: string;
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
  useCase: "",
  influencerSet: "",
  regularProfile: "",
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

export const { setUser, setToken, clearState } = authSlice.actions;

export default authSlice.reducer;
