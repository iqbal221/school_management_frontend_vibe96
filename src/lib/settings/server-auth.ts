import "server-only";
import { getApiBaseUrl } from "./server-store";

type AuthResult = { ok: boolean; status: number; message: string; role?: string };

function decodeJwtPayload(token: string): Record<string, any> | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const json = Buffer.from(part.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * user-only guard for settings routes.
 * 1. Token must be present.
 * 2. Token must be accepted by the backend (it verifies the signature and expiry).
 * 3. The token's role must be user.
 * The backend stays the source of truth for identity; the role check here limits what
 * this app will expose.
 */
export async function requireSuperuser(req: Request): Promise<AuthResult> {
  const token = req.headers.get("authorization");
  if (!token) {
    return { ok: false, status: 401, message: "Please sign in to continue." };
  }

  const payload = decodeJwtPayload(token);
  if (!payload || payload.userRole !== "user") {
    return { ok: false, status: 403, message: "Only Super users can change these settings." };
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}/user?limit=1&page=1`, {
      headers: { Authorization: token },
      cache: "no-store",
    });
    if (!res.ok) {
      return { ok: false, status: 401, message: "Your session has expired. Please sign in again." };
    }
  } catch {
    return { ok: false, status: 502, message: "Could not reach the school server to verify your session." };
  }

  return { ok: true, status: 200, message: "", role: payload.userRole };
}
