"use client";
import { useEffect } from "react";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import apiRequest from "../../../utils/apiRequest";
import { useAppDispatch } from "@/store/hooks";
import { setFolders } from "@/store/slice/folderSlice";

export default function NewLayout({ children }: { children: React.ReactNode }) {
  const userData = useSelector((state: RootState) => state.auth);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (userData.isAuthenticated === true) {
      apiRequest("GET", "/save/folder").then((res) => {
        if (res.success) {
          dispatch(setFolders(res.data.results));
        }
      });
    }
  }, [userData, dispatch]);

  return <div>{children}</div>;
}
