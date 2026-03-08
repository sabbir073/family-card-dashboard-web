import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { createClient } from "@supabase/supabase-js";

/**
 * NextAuth v5 configuration with CredentialsProvider.
 * Authenticates against the Supabase `users` table with bcrypt password comparison.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        try {
          // Use a direct Supabase client (not the cookie-based server client)
          const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
          );

          // Query the users table for the provided email
          const { data: user, error } = await supabase
            .from("users")
            .select(
              "id, email, full_name, password_hash, role, district_id, upazila_id, is_active"
            )
            .eq("email", email)
            .single();

          if (error || !user) {
            console.error("User lookup failed:", error?.message || "not found");
            return null;
          }

          // Check if account is active
          if (!user.is_active) {
            console.error("User account is inactive:", email);
            return null;
          }

          // Compare password with bcrypt hash
          const bcrypt = await import("bcryptjs");
          const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
          );

          if (!passwordMatch) {
            console.error("Password mismatch for:", email);
            return null;
          }

          // Return user object (this gets stored in the JWT)
          return {
            id: user.id,
            email: user.email,
            name: user.full_name,
            role: user.role,
            district_id: user.district_id,
            upazila_id: user.upazila_id,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
});
