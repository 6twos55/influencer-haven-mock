import { createSlice } from "@reduxjs/toolkit";

interface UiState {
  isProfileMenuOpen: boolean;
}

const initialState: UiState = {
  isProfileMenuOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openProfileMenu: (state) => {
      state.isProfileMenuOpen = true;
    },
    closeProfileMenu: (state) => {
      state.isProfileMenuOpen = false;
    },
    toggleProfileMenu: (state) => {
      state.isProfileMenuOpen = !state.isProfileMenuOpen;
    },
  },
});

export const { openProfileMenu, closeProfileMenu, toggleProfileMenu } =
  uiSlice.actions;
export default uiSlice.reducer;