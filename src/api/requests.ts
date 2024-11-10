import { AxiosResponse } from "axios";
import { apiInstance } from "./instance";

type Response<DataType = any> = Promise<
  AxiosResponse<{
    data?: DataType;
    statusCode?: number;
    error?: string;
  }>
>;

export const apiRequests = {
  login: (payload: { email: string; password: string }): Response => {
    return apiInstance.post("/auth/login", payload);
  },
  signup: (payload: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    referralCode: string;
  }): Response => {
    return apiInstance.post("/auth/sign-up", payload);
  },
};
