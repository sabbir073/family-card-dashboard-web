"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/graphics/Logo";
import { GovernmentSeal } from "@/components/graphics/GovernmentSeal";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useTranslation, useLocale } from "@/lib/i18n";

/**
 * Login page with centered card layout, government branding, and language toggle.
 * Redirects authenticated users to their role-specific dashboard.
 */
export default function LoginPage() {
  const t = useTranslation("login");
  const tCommon = useTranslation("common");
  const { locale } = useLocale();
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect authenticated users away from login
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      const role = (session.user as { role?: string }).role;
      const destination = getRoleLanding(role);
      router.replace(destination);
    }
  }, [status, session, router]);

  // Show loading while checking auth
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#006a4e] border-t-transparent" />
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render login form if already authenticated (will redirect)
  if (status === "authenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#006a4e] border-t-transparent" />
          <p className="text-gray-500 text-sm">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4">
      {/* Language toggle at top-right */}
      <div className="absolute top-4 right-4">
        <LanguageToggle />
      </div>

      {/* Card */}
      <div className="w-full max-w-md">
        {/* Header with branding */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <GovernmentSeal size={56} />
          </div>
          <p className="text-xs text-gray-500 mb-4">{tCommon("government")}</p>
          <div className="flex justify-center mb-3">
            <Logo size={48} showText={false} locale={locale} />
          </div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">
            {tCommon("appName")}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {tCommon("appTagline")}
          </p>
        </div>

        {/* Login card */}
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-lg">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              {t("title")}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">{t("subtitle")}</p>
          </div>

          <LoginForm />
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            &copy; 2026 {tCommon("appName")}.{" "}
            {t("copyright")}.
          </p>
          <p className="text-xs text-gray-400 mt-1">{tCommon("ministry")}</p>
        </div>
      </div>
    </div>
  );
}

/** Map role to default landing page */
function getRoleLanding(role?: string): string {
  switch (role) {
    case "super_admin":
    case "secretary":
    case "director":
    case "analyst":
      return "/national";
    case "dc":
    case "uno":
    case "sso":
      return "/district";
    case "tcb_manager":
      return "/tcb";
    case "field_officer":
      return "/field-officer";
    case "beneficiary":
      return "/beneficiary-portal";
    default:
      return "/national";
  }
}
