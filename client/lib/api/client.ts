import axios, { AxiosError } from "axios";

import { getStoredAdminToken } from "./token-storage";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1").replace(
  /\/$/,
  "",
);

export class ApiServiceError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiServiceError";
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredAdminToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const message = error.response?.data?.message ?? error.message ?? "Request failed.";

    return Promise.reject(
      new ApiServiceError(message, error.response?.status, error.response?.data),
    );
  },
);

export const isApiErrorStatus = (error: unknown, statusCode: number) =>
  error instanceof ApiServiceError && error.statusCode === statusCode;