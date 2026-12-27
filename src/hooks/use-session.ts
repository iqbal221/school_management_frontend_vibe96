// "use client";

// import { readSession, SessionUser } from "@/lib/auth/session";
// import { useEffect, useState } from "react";


// /**
//  * undefined: still checking (first render, avoids a flash of redirect)
//  * null: no valid session
//  * object: signed in
//  */
// export function useSession(): SessionUser | null | undefined {
//   const [session, setSession] = useState<SessionUser | null | undefined>(undefined);

//   useEffect(() => {
//     setSession(readSession());

//     const onStorage = (e: StorageEvent) => {
//       if (e.key === "accessToken") setSession(readSession());
//     };
//     window.addEventListener("storage", onStorage);
//     return () => window.removeEventListener("storage", onStorage);
//   }, []);

//   return session;
// }