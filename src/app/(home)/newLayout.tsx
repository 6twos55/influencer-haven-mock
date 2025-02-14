"use client";
import { useEffect } from "react";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import apiRequest from "../../../utils/apiRequest";
import { useAppDispatch } from "@/store/hooks";
import { setFolders } from "@/store/slice/folderSlice";
import { setUser } from "@/store/slice/authSlice";

export default function NewLayout({ children }: { children: React.ReactNode }) {
  const authentication = useSelector((state: RootState) => state.userToken);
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

  const initializeData = async () => {
    await Promise.all([fetchUserData(), fetchSaveFolder()]);
  };

  useEffect(() => {
    if (authentication.isAuthenticated === true) {
      let mounted = true;
      if (mounted) {
        // initializeData();
      }
      return () => {
        mounted = false;
      };
    }
  }, [authentication, initializeData]);

  return <div>{children}</div>;
}
