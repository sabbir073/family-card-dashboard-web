"use client";

import { useRole } from "@/lib/rbac/hooks";
import { hasPermission, type ModuleType } from "@/lib/rbac/roles";
import { useTranslation } from "@/lib/i18n";

interface RoleGuardProps {
  module: ModuleType;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Wraps page content and checks if the current user's role has permission
 * for the specified module. Shows a 403 page if unauthorized.
 */
export function RoleGuard({ module, children, fallback }: RoleGuardProps) {
  const { role, isLoading, isAuthenticated } = useRole();
  const t = useTranslation("errors");

  // Show nothing while loading session
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#006a4e] border-t-transparent" />
          <p className="text-gray-500 text-sm">{t("loading", "Loading...")}</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated || !role) {
    return null; // proxy.ts should have already redirected
  }

  // Check permission
  if (!hasPermission(role, module)) {
    if (fallback) return <>{fallback}</>;

    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center max-w-md">
          <div className="text-6xl font-bold text-red-500 mb-4">403</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {t("forbidden")}
          </h2>
          <p className="text-gray-500 mb-6">{t("forbiddenMessage")}</p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#1e3a5f] text-white hover:bg-[#2a4f7f] transition-colors"
          >
            {t("goHome")}
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
