import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./slice/authSlice";
import folderReducer from "./slice/folderSlice";
import userTokenReducer from "./slice/userTokenSlice";
import uiReducer from "./slice/uiSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "folder", "userToken"],
};

const rootReducer = combineReducers({
  auth: authReducer,
  folder: folderReducer,
  userToken: userTokenReducer,
  ui: uiReducer,
});

const rootReducerWithReset = (state: any, action: any) => {
  if (action.type === "global/clearState") {
    storage.removeItem("persist:root");
    return rootReducer(undefined, action);
  }
  return rootReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducerWithReset);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export const persistor = persistStore(store);

export const clearState = () => async (dispatch: AppDispatch) => {
  await persistor.purge();
  dispatch({ type: "global/clearState" });
};

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
