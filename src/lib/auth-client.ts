import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";
export const authClient = createAuthClient({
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
