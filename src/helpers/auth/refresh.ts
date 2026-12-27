import axios from "axios";
import { getBaseUrl } from "@/helpers/config/envConfig";
import { clearAccessToken, storeUserInfo } from "@/service/auth.service";

// Shared request: when several calls get 401 at the same time, only one refresh runs.
let inFlight: Promise<string | null> | null = null;

/**
 * Asks the server for a new access token using the httpOnly refresh cookie.
 * Returns the new token, or null if the session has ended.
 */
export function refreshAccessToken(): Promise<string | null> {
  if (!inFlight) {
    inFlight = requestNewToken().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

async function requestNewToken(): Promise<string | null> {
  try {
    // Plain axios, not the app's instance, so no interceptor can trigger a second refresh
    const res = await axios.post(
      `${getBaseUrl()}/auth/refresh-token`,
      null,
      { withCredentials: true },
    );

    const token = res.data?.data?.accessToken as string | undefined;
    if (!token) return null;

    storeUserInfo({ accessToken: token });
    return token;
  } catch (err) {
    // Only a rejected refresh ends the session. A network error keeps the stored token,
    // so a brief outage does not log the user out.
    if (axios.isAxiosError(err) && err.response?.status === 401) {
      clearAccessToken();
    }
    return null;
  }
}