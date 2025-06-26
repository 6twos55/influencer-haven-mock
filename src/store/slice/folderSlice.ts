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
    removeContentFromFolder: (
      state,
      action: PayloadAction<{ folderId: string; contentId: string }>
    ) => {
      const folder = state.folders.find(
        (folder) => folder._id === action.payload.folderId
      );
      if (folder && folder.savedContent) {
        folder.savedContent = folder.savedContent.filter(
          (content) => content._id !== action.payload.contentId
        );
      }
    },
    clearFolders: () => initialState,
  },
});

export const {
  setFolders,
  addFolder,
  removeFolder,
  removeContentFromFolder,
  clearFolders,
} = folderSlice.actions;

export default folderSlice.reducer;
