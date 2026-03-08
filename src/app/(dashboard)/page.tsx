"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "@/lib/rbac/hooks";
import { getDefaultRoute } from "@/lib/rbac/permissions";

/**
 * Dashboard root page — redirects users to their role-specific default page.
 *
 * Role routing:
 *  - super_admin, secretary, director, analyst -> /national
 *  - dc, uno, sso -> /district
 *  - tcb_manager -> /tcb
 *  - field_officer -> /field-officer
 *  - beneficiary -> /beneficiary-portal
 */
export default function DashboardRootPage() {
  const { role, isLoading } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && role) {
      const defaultRoute = getDefaultRoute(role);
      router.replace(defaultRoute);
    }
  }, [role, isLoading, router]);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#006a4e] border-t-transparent" />
        <p className="text-gray-500 text-sm">Redirecting...</p>
      </div>
    </div>
  );
}
