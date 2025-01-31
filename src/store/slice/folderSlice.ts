import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GetSavedFolder } from "../../../utils/type";

interface FolderState {
  folders: GetSavedFolder[];
}

const initialState: FolderState = {
  folders: [],
};

const folderSlice = createSlice({
  name: "folder",
  initialState,
  reducers: {
    setFolders: (state, action: PayloadAction<GetSavedFolder[]>) => {
      state.folders = action.payload; 
    },
    addFolder: (state, action: PayloadAction<GetSavedFolder>) => {
      state.folders.push(action.payload);
    },
    removeFolder: (state, action: PayloadAction<string>) => {
      state.folders = state.folders.filter(
        (folder) => folder._id !== action.payload
      );
    },
  },
});

export const { setFolders, addFolder, removeFolder } = folderSlice.actions;
export default folderSlice.reducer;
