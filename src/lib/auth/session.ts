// import { getAccessToken } from "@/service/auth.service";


// export type SessionUser = {
//   id: string;
//   role: string;
//   exp?: number;
// };

// /** Decodes the JWT payload. The server still verifies every request. */
// function decodePayload(token: string): Record<string, unknown> | null {
//   try {
//     const part = token.split(".")[1];
//     if (!part) return null;

//     // base64url to base64, with the padding atob needs
//     const base64 = part
//       .replace(/-/g, "+")
//       .replace(/_/g, "/")
//       .padEnd(Math.ceil(part.length / 4) * 4, "=");

//     return JSON.parse(atob(base64)) as Record<string, unknown>;
//   } catch {
//     return null;
//   }
// }

// /** Returns the signed-in user, or null when there is no valid, unexpired session. */
// export function readSession(): SessionUser | null {
//   const token = getAccessToken();
//   if (!token) return null;

//   const payload = decodePayload(token);
//   if (!payload) return null;

//   // Your tokens use userRole. Accept role too, for future tokens.
//   const id = (payload.id ?? payload.sub) as string | undefined;
//   const role = (payload.role ?? payload.userRole) as string | undefined;
//   const exp = typeof payload.exp === "number" ? payload.exp : undefined;

//   if (!id || !role) return null;
//   if (exp !== undefined && exp * 1000 <= Date.now()) return null;

//   return { id: String(id), role: String(role), exp };
// }