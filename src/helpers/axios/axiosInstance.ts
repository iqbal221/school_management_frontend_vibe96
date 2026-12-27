import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { refreshAccessToken } from "@/helpers/auth/refresh";
import { getAccessToken } from "@/service/auth.service";
import type { IGenericErrorResponse } from "@/types/common";

/** The error body the backend sends. */
type ErrorBody = {
  message?: string;
  statusCode?: number;
  errorMessages?: { path: string | number; message: string }[];
};

/** Adds a flag so a request is retried at most once. */
type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const instance = axios.create({
  timeout: 60000,
  headers: { Accept: "application/json" },
});

/* ---------- request: attach the access token ---------- */

instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  // Let the browser set the multipart boundary for FormData
  const isForm = typeof FormData !== "undefined" && config.data instanceof FormData;
  if (!isForm && !config.headers.get("Content-Type")) {
    config.headers.set("Content-Type", "application/json");
  }

  return config;
});

/* ---------- response: unwrap success, normalize and reject errors ---------- */

instance.interceptors.response.use(
  // Returns { data, meta } instead of a full AxiosResponse, which is what the app expects.
  // The cast is intentional: the shape differs from AxiosResponse on purpose.
  ((response: AxiosResponse) => ({
    data: response.data?.data,
    meta: response.data?.meta,
  })) as unknown as (response: AxiosResponse) => AxiosResponse,

  async (error: AxiosError<ErrorBody>) => {
    const original = error.config as RetryableConfig | undefined;
    const status = error.response?.status;
    const isAuthEndpoint = original?.url?.includes("/auth/") ?? false;

    // Expired access token: refresh once, then retry the original request
    if (status === 401 && original && !original._retry && !isAuthEndpoint) {
      original._retry = true;

      const freshToken = await refreshAccessToken();
      if (freshToken) {
        original.headers.set("Authorization", `Bearer ${freshToken}`);
        return instance(original);
      }
    }

    // Reject so callers' catch blocks run and RTK Query receives an error
    const body = error.response?.data;
    const message = body?.message ?? error.message ?? "Something went wrong";

    const normalized: IGenericErrorResponse = {
      statusCode: status ?? 500,
      message,
      errorMessages: body?.errorMessages ?? [{ path: "", message }],
    };

    return Promise.reject(normalized);
  },
);

export { instance };