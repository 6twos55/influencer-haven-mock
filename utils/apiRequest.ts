"use server";
import { cookies } from "next/headers";
import axios from "axios";

type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export default async function apiRequest(
  method: HttpMethod,
  path: string,
  data: Record<string, unknown> | null = null
) {
  try {
    const cookie = (await cookies()).get("Access");
    const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}${path}`;

    const headers = {
      "Content-Type": "application/json",
      ...(cookie?.value && { Authorization: `Bearer ${cookie.value}` }),
    };

    const response = await axios({
      method,
      url,
      headers,
      data: data ?? undefined,
      // timeout: 10000,
    });

    return {
      success: true,
      status: response.status,
      ...response.data,
    };
  } catch (error: unknown) {
    // console.error("API Request Error:", error.response.data);

    if (axios.isAxiosError(error)) {
      return {
        success: false,
        status: error.response?.status || 500,
        message: error.response?.data?.message || "Network Error",
      };
    }

    return {
      success: false,
      status: 500,
      message: "Unexpected Error",
    };
  }
}
