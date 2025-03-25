import { useSelector } from "react-redux";
import { useAppDispatch } from "@/store/hooks";
import { setFolders } from "@/store/slice/folderSlice";
import { setUser } from "@/store/slice/authSlice";
import apiRequest from "../../utils/apiRequest";

export const useGlobalState = () => {
  const dispatch = useAppDispatch();

  const fetchUserData = async () => {
    try {
      const response = await apiRequest("GET", "/user");
      dispatch(setUser({ ...response.data, isAuthenticated: true }));
    } catch (err) {
    } finally {
    }
  };

  const fetchSaveFolder = () => {
    apiRequest("GET", "/save/folder").then((res) => {
      if (res.success) {
        dispatch(setFolders(res.data.results));
      }
    });
  };

  return { fetchUserData, fetchSaveFolder };
};
