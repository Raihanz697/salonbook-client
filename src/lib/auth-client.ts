import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";
export const authClient = createAuthClient({
  // BetterAuth lives on the Next.js app itself (/api/auth/*), NOT the Express
  // backend (NEXT_PUBLIC_API_URL). Fall back to the current origin in-browser.
  baseURL:
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined" ? window.location.origin : undefined),
  plugins: [inferAdditionalFields<typeof auth>()],
});
export const { signIn, signUp, signOut, useSession } = authClient;
export type ClientUser = {
  id: string; name: string; email: string; image?: string | null;
  role?: string; isBlocked?: boolean; phone?: string | null; emailVerified?: boolean; createdAt?: Date; updatedAt?: Date;
};
export function dashboardPath(user?: ClientUser | null) {
  if (!user) return "/signin";
  return user.role === "admin" ? "/dashboard/admin" : "/dashboard/customer";
}
