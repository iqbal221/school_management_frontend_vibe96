import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import axios, { type AxiosError } from "axios";

import { getAccessToken } from "@/service/auth.service";
import { refreshAccessToken } from "../auth/refresh";

export type AxiosBaseQueryArgs = {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  data?: unknown;
  params?: unknown;
  contentType?: string;
};

export type AxiosBaseQueryError = {
  status: number | string;
  data: unknown;
};

/** Unwraps { success, statusCode, data } responses. Other bodies pass through unchanged. */
function unwrapBody(body: unknown): unknown {
  if (
    body &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    "data" in body &&
    ("success" in body || "statusCode" in body)
  ) {
    return (body as { data: unknown }).data;
  }
  return body;
}

function buildHeaders(token: string | null, data: unknown, contentType?: string) {
  const headers: Record<string, string> = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  // Let the browser set the multipart boundary for FormData
  const isForm = typeof FormData !== "undefined" && data instanceof FormData;
  if (!isForm) headers["Content-Type"] = contentType ?? "application/json";

  return headers;
}

function toError(err: unknown): { error: AxiosBaseQueryError } {
  const e = err as AxiosError<{ message?: string }>;
  return {
    error: {
      status: e.response?.status ?? "NETWORK_ERROR",
      data: e.response?.data ?? { message: e.message },
    },
  };
}

export const axiosBaseQuery =
  ({ baseUrl }: { baseUrl: string }): BaseQueryFn<
    AxiosBaseQueryArgs,
    unknown,
    AxiosBaseQueryError
  > =>
  async ({ url, method = "GET", data, params, contentType }) => {
    const send = (token: string | null) =>
      axios({
        url: `${baseUrl}${url}`,
        method,
        data,
        params,
        headers: buildHeaders(token, data, contentType),
        withCredentials: true,
      });

    try {
      const res = await send(getAccessToken());
      return { data: unwrapBody(res.data) ?? null };
    } catch (err) {
      const status = (err as AxiosError).response?.status;
      const isAuthEndpoint = url.startsWith("/auth/");

      // Access token rejected: refresh once, then retry this request
      if (status === 401 && !isAuthEndpoint) {
        const fresh = await refreshAccessToken();
        if (fresh) {
          try {
            const retry = await send(fresh);
            return { data: unwrapBody(retry.data) ?? null };
          } catch (retryErr) {
            return toError(retryErr);
          }
        }
      }

      return toError(err);
    }
  };