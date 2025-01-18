"use server";
import { cookies } from "next/headers";
import axios from "axios";

type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export default async function apiRequest(
  method: HttpMethod,
  path: string,
  data: Record<string, unknown> | null = null
) {
  const cookie = (await cookies()).get("Access");
  const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}${path}`;

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${cookie?.value}`,
  };

  try {
    const response = await axios({
      method,
      url,
      headers,
      data: data !== null ? data : undefined,
    });

    return {
      success: true,
      status: response.status,
      ...response.data,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        status: error.response ? error.response.status : 500,
        ...(error.response
          ? error.response.data
          : { message: "Internal Server Error" }),
      };
    } else {
      return {
        success: false,
        status: 500,
        message: "Internal Server Error",
      };
    }
  }
}
