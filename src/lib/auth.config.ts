import type { NextAuthConfig } from "next-auth";

/**
 * NextAuth v5 edge-compatible configuration.
 * This config is used by the proxy (route protection) and does not include
 * the Credentials provider (which requires Node.js runtime for bcrypt).
 */
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/(dashboard)") ||
        nextUrl.pathname.startsWith("/national") ||
        nextUrl.pathname.startsWith("/district") ||
        nextUrl.pathname.startsWith("/beneficiar") ||
        nextUrl.pathname.startsWith("/payments") ||
        nextUrl.pathname.startsWith("/fraud") ||
        nextUrl.pathname.startsWith("/tcb") ||
        nextUrl.pathname.startsWith("/field-officer") ||
        nextUrl.pathname.startsWith("/surveys") ||
        nextUrl.pathname.startsWith("/grievances") ||
        nextUrl.pathname.startsWith("/disaster") ||
        nextUrl.pathname.startsWith("/users") ||
        nextUrl.pathname.startsWith("/roles") ||
        nextUrl.pathname.startsWith("/audit") ||
        nextUrl.pathname.startsWith("/settings") ||
        nextUrl.pathname.startsWith("/reports") ||
        nextUrl.pathname.startsWith("/analytics") ||
        nextUrl.pathname.startsWith("/women-empowerment") ||
        nextUrl.pathname.startsWith("/family-score");

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect to login
      }

      // Allow public routes: login, transparency, api
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.district_id = (user as { district_id?: string }).district_id;
        token.upazila_id = (user as { upazila_id?: string }).upazila_id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { district_id?: string }).district_id =
          token.district_id as string;
        (session.user as { upazila_id?: string }).upazila_id =
          token.upazila_id as string;
      }
      return session;
    },
  },
  providers: [], // Providers are added in auth.ts (Node.js runtime only)
};
