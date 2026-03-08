"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useTranslation, useLocale } from "@/lib/i18n";
import { useRole } from "@/lib/rbac/hooks";
import { getRoleLabel } from "@/lib/rbac/roles";
import { LanguageToggle } from "./LanguageToggle";
import { AvatarPlaceholder } from "@/components/graphics/AvatarPlaceholder";
import { useSession } from "next-auth/react";

/**
 * Dashboard header with user info, language toggle, notifications, and breadcrumb.
 */
export function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const pathname = usePathname();
  const t = useTranslation("header");
  const tCommon = useTranslation("common");
  const { locale } = useLocale();
  const { role } = useRole();
  const { data: session } = useSession();

  const userName = session?.user?.name ?? "";
  const roleLabel = role ? getRoleLabel(role, locale) : "";

  // Build breadcrumb from pathname
  const breadcrumbs = buildBreadcrumbs(pathname, locale);

  // Mock notification count
  const notificationCount = 3;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-3 shadow-sm">
      {/* Left: Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500">
        <a href="/" className="hover:text-[#1e3a5f] transition-colors">
          {t("breadcrumbHome")}
        </a>
        {breadcrumbs.map((crumb, index) => (
          <span key={index} className="flex items-center gap-2">
            <span className="text-gray-300">/</span>
            {index === breadcrumbs.length - 1 ? (
              <span className="text-[#1e3a5f] font-medium">{crumb.label}</span>
            ) : (
              <a
                href={crumb.href}
                className="hover:text-[#1e3a5f] transition-colors"
              >
                {crumb.label}
              </a>
            )}
          </span>
        ))}
      </nav>

      {/* Right: Controls */}
      <div className="flex items-center gap-4">
        {/* Language Toggle */}
        <LanguageToggle />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label={t("notifications")}
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#f42a41] text-[10px] font-bold text-white">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-lg border border-gray-200 bg-white shadow-lg z-50">
              <div className="flex items-center justify-between border-b px-4 py-3">
                <span className="font-semibold text-sm text-gray-800">
                  {t("notifications")}
                </span>
                <button className="text-xs text-[#006a4e] hover:underline">
                  {t("markAllRead")}
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto p-2">
                <p className="px-3 py-6 text-center text-sm text-gray-400">
                  {t("noNotifications")}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100 transition-colors"
          >
            <AvatarPlaceholder size={32} name={userName} />
            <div className="hidden md:flex flex-col items-start">
              <span className="text-sm font-medium text-gray-800 leading-tight">
                {userName}
              </span>
              <span className="text-xs text-gray-500 leading-tight">
                {roleLabel}
              </span>
            </div>
          </button>

          {/* Profile dropdown */}
          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg z-50">
              <div className="p-2">
                <a
                  href="/profile"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  {t("myProfile")}
                </a>
                <a
                  href="/settings"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  {t("settings")}
                </a>
                <hr className="my-1" />
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  {t("logout")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/**
 * Build breadcrumb items from a pathname.
 */
function buildBreadcrumbs(
  pathname: string,
  locale: string
): { label: string; href: string }[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];

  // Route segment label mapping
  const segmentLabels: Record<string, Record<string, string>> = {
    national: { bn: "জাতীয় ড্যাশবোর্ড", en: "National Dashboard" },
    district: { bn: "জেলা ড্যাশবোর্ড", en: "District Dashboard" },
    beneficiaries: { bn: "সুবিধাভোগী", en: "Beneficiaries" },
    payments: { bn: "পেমেন্ট", en: "Payments" },
    fraud: { bn: "জালিয়াতি", en: "Fraud Detection" },
    tcb: { bn: "টিসিবি", en: "TCB" },
    "field-officer": { bn: "মাঠ কর্মকর্তা", en: "Field Officer" },
    surveys: { bn: "জরিপ", en: "Surveys" },
    grievances: { bn: "অভিযোগ", en: "Grievances" },
    disaster: { bn: "দুর্যোগ", en: "Disaster" },
    transparency: { bn: "স্বচ্ছতা পোর্টাল", en: "Transparency" },
    admin: { bn: "প্রশাসন", en: "Admin" },
    reports: { bn: "প্রতিবেদন", en: "Reports" },
    analytics: { bn: "বিশ্লেষণ", en: "Analytics" },
    "beneficiary-portal": { bn: "সুবিধাভোগী পোর্টাল", en: "Beneficiary Portal" },
    "women-empowerment": { bn: "নারী ক্ষমতায়ন", en: "Women Empowerment" },
    "family-score": { bn: "পরিবার স্কোর", en: "Family Score" },
    users: { bn: "ব্যবহারকারী", en: "Users" },
    roles: { bn: "ভূমিকা", en: "Roles" },
    audit: { bn: "অডিট লগ", en: "Audit Log" },
    settings: { bn: "সেটিংস", en: "Settings" },
    inventory: { bn: "মজুদ", en: "Inventory" },
    distribution: { bn: "বিতরণ", en: "Distribution" },
    reconciliation: { bn: "সমন্বয়", en: "Reconciliation" },
    alerts: { bn: "সতর্কতা", en: "Alerts" },
    tasks: { bn: "কার্যক্রম", en: "Tasks" },
    registration: { bn: "নিবন্ধন", en: "Registration" },
    disbursements: { bn: "বিতরণ", en: "Disbursements" },
    history: { bn: "ইতিহাস", en: "History" },
    zones: { bn: "এলাকা", en: "Zones" },
  };

  let currentPath = "";
  for (const segment of segments) {
    currentPath += `/${segment}`;
    const labels = segmentLabels[segment];
    const label = labels
      ? labels[locale] ?? labels["en"] ?? segment
      : segment;
    crumbs.push({ label, href: currentPath });
  }

  return crumbs;
}
