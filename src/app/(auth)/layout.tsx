"use client";

import { LocaleProvider } from "@/lib/i18n";
import { SessionProvider } from "next-auth/react";

/**
 * Auth layout — wraps (auth) pages with providers but no sidebar/header.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <LocaleProvider>{children}</LocaleProvider>
    </SessionProvider>
  );
}
