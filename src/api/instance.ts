import axios, { AxiosError } from "axios";
import { useRouter } from "next/router";

export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 20000,
});

apiInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("access_token");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    console.error("API Error:", error.response?.data);
    console.error("Client Error:", error.request);

    if (error.response?.status === 401) {
      const router = useRouter();
      router.push("/signin");
    }

    return Promise.reject(error);
  }
);
