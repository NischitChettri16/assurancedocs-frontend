import axios from "axios";
import { redirectToLogin } from "@/utils/redirectToLogin";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({
  baseURL: BASE_URL,

  withCredentials: true,

  headers: {
    "Content-Type":
      "multipart/form-data",
  },
});

/**
 * Request Interceptor
 */
const refreshAccessToken =
  async () => {
    try {
      await axios.post(
        `${BASE_URL}/api/auth/refresh/`,
        {},
        {
          withCredentials:
            true,
        }
      );

      return true;
    } catch {
      return false;
    }
  };

/**
 * Response Interceptor
 */

api.interceptors.response.use(
  (response) =>
    response,

  async (error) => {
    const originalRequest =
      error.config;

    if (
      error.response?.status ===
        401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry =
        true;

      const refreshed =
        await refreshAccessToken();

      if (
        refreshed
      ) {
        return api(
          originalRequest
        );
      }

      redirectToLogin();
    }

    return Promise.reject(
      error
    );
  }
);

export default api;