"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslation, useLocale } from "@/lib/i18n";
import { useRole } from "@/lib/rbac/hooks";
import { hasPermission, Module, type ModuleType } from "@/lib/rbac/roles";
import { Logo } from "@/components/graphics/Logo";

interface MenuItem {
  label: string;
  href: string;
  module: ModuleType;
  icon: string;
  children?: Omit<MenuItem, "children">[];
}

/**
 * Collapsible sidebar with role-based menu items.
 * Only shows menu items the current role has permission for.
 */
export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const t = useTranslation("sidebar");
  const { locale } = useLocale();
  const { role } = useRole();

  const menuItems: MenuItem[] = [
    {
      label: t("national"),
      href: "/national",
      module: Module.NATIONAL_DASHBOARD,
      icon: "📊",
    },
    {
      label: t("district"),
      href: "/district",
      module: Module.DISTRICT_DASHBOARD,
      icon: "🏛️",
    },
    {
      label: t("beneficiaries"),
      href: "/beneficiaries",
      module: Module.BENEFICIARY_MANAGEMENT,
      icon: "👥",
      children: [
        {
          label: t("beneficiaryList"),
          href: "/beneficiaries",
          module: Module.BENEFICIARY_MANAGEMENT,
          icon: "📋",
        },
        {
          label: t("registration"),
          href: "/beneficiaries/registration",
          module: Module.BENEFICIARY_MANAGEMENT,
          icon: "📝",
        },
      ],
    },
    {
      label: t("payments"),
      href: "/payments",
      module: Module.PAYMENT_DISBURSEMENT,
      icon: "💰",
      children: [
        {
          label: t("disbursements"),
          href: "/payments/disbursements",
          module: Module.PAYMENT_DISBURSEMENT,
          icon: "💳",
        },
        {
          label: t("paymentHistory"),
          href: "/payments/history",
          module: Module.PAYMENT_DISBURSEMENT,
          icon: "📜",
        },
      ],
    },
    {
      label: t("fraudDetection"),
      href: "/fraud",
      module: Module.FRAUD_DETECTION,
      icon: "🚨",
      children: [
        {
          label: t("fraudAlerts"),
          href: "/fraud/alerts",
          module: Module.FRAUD_DETECTION,
          icon: "⚠️",
        },
        {
          label: t("fraudReports"),
          href: "/fraud/reports",
          module: Module.FRAUD_DETECTION,
          icon: "📑",
        },
      ],
    },
    {
      label: t("tcb"),
      href: "/tcb",
      module: Module.TCB_MANAGEMENT,
      icon: "🏪",
      children: [
        {
          label: t("tcbInventory"),
          href: "/tcb/inventory",
          module: Module.TCB_MANAGEMENT,
          icon: "📦",
        },
        {
          label: t("tcbDistribution"),
          href: "/tcb/distribution",
          module: Module.TCB_MANAGEMENT,
          icon: "🚛",
        },
        {
          label: t("tcbReconciliation"),
          href: "/tcb/reconciliation",
          module: Module.TCB_MANAGEMENT,
          icon: "✅",
        },
      ],
    },
    {
      label: t("fieldOfficer"),
      href: "/field-officer",
      module: Module.FIELD_OPERATIONS,
      icon: "🗺️",
      children: [
        {
          label: t("fieldOfficerTasks"),
          href: "/field-officer/tasks",
          module: Module.FIELD_OPERATIONS,
          icon: "📋",
        },
        {
          label: t("surveys"),
          href: "/field-officer/surveys",
          module: Module.SURVEYS,
          icon: "📝",
        },
      ],
    },
    {
      label: t("grievances"),
      href: "/grievances",
      module: Module.GRIEVANCES,
      icon: "📩",
    },
    {
      label: t("disaster"),
      href: "/disaster",
      module: Module.DISASTER_MANAGEMENT,
      icon: "🌊",
      children: [
        {
          label: t("disasterAlerts"),
          href: "/disaster/alerts",
          module: Module.DISASTER_MANAGEMENT,
          icon: "🔔",
        },
        {
          label: t("affectedZones"),
          href: "/disaster/zones",
          module: Module.DISASTER_MANAGEMENT,
          icon: "📍",
        },
      ],
    },
    {
      label: t("transparency"),
      href: "/transparency",
      module: Module.TRANSPARENCY_PORTAL,
      icon: "🔍",
    },
    {
      label: t("reports"),
      href: "/reports",
      module: Module.REPORTS,
      icon: "📊",
    },
    {
      label: t("analytics"),
      href: "/analytics",
      module: Module.ANALYTICS,
      icon: "📈",
    },
    {
      label: t("beneficiaryPortal"),
      href: "/beneficiary-portal",
      module: Module.BENEFICIARY_PORTAL,
      icon: "🏠",
    },
    {
      label: t("womenEmpowerment"),
      href: "/women-empowerment",
      module: Module.WOMEN_EMPOWERMENT,
      icon: "👩",
    },
    {
      label: t("admin"),
      href: "/users",
      module: Module.USER_MANAGEMENT,
      icon: "⚙️",
      children: [
        {
          label: t("userManagement"),
          href: "/users",
          module: Module.USER_MANAGEMENT,
          icon: "👤",
        },
        {
          label: t("roleManagement"),
          href: "/roles",
          module: Module.ROLE_MANAGEMENT,
          icon: "🔐",
        },
        {
          label: t("auditLog"),
          href: "/audit",
          module: Module.AUDIT_LOG,
          icon: "📜",
        },
        {
          label: t("systemSettings"),
          href: "/settings",
          module: Module.SYSTEM_SETTINGS,
          icon: "🔧",
        },
      ],
    },
  ];

  // Filter menu items based on role permissions
  const filteredItems = menuItems.filter((item) => {
    if (!role) return false;
    // If item has children, check if at least one child is accessible
    if (item.children) {
      return item.children.some((child) => hasPermission(role, child.module));
    }
    return hasPermission(role, item.module);
  });

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const toggleGroup = (label: string) => {
    setExpandedGroup(expandedGroup === label ? null : label);
  };

  return (
    <aside
      className={`
        flex flex-col bg-[#1e3a5f] text-white h-screen sticky top-0
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-16" : "w-64"}
      `}
    >
      {/* Logo area */}
      <div className="flex items-center justify-between px-3 py-4 border-b border-white/10">
        {!collapsed && <Logo size={36} showText={true} locale={locale} />}
        {collapsed && <Logo size={32} showText={false} locale={locale} />}
      </div>

      {/* Menu items */}
      <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        <ul className="space-y-0.5 px-2">
          {filteredItems.map((item) => {
            const active = isActive(item.href);
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedGroup === item.label;

            // Filter children by permission
            const visibleChildren = hasChildren
              ? item.children!.filter(
                  (child) => role && hasPermission(role, child.module)
                )
              : [];

            return (
              <li key={item.href}>
                {hasChildren ? (
                  <>
                    <button
                      onClick={() => toggleGroup(item.label)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                        transition-colors duration-150
                        ${
                          active
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        }
                      `}
                      title={collapsed ? item.label : undefined}
                    >
                      <span className="text-base flex-shrink-0">
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left truncate">
                            {item.label}
                          </span>
                          <span
                            className={`transition-transform duration-200 text-xs ${
                              isExpanded ? "rotate-90" : ""
                            }`}
                          >
                            ▶
                          </span>
                        </>
                      )}
                    </button>
                    {!collapsed && isExpanded && (
                      <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                        {visibleChildren.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`
                                flex items-center gap-2 px-3 py-2 rounded-lg text-xs
                                transition-colors duration-150
                                ${
                                  isActive(child.href)
                                    ? "bg-white/15 text-white"
                                    : "text-white/60 hover:bg-white/10 hover:text-white"
                                }
                              `}
                            >
                              <span className="text-sm">{child.icon}</span>
                              <span className="truncate">{child.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                      transition-colors duration-150
                      ${
                        active
                          ? "bg-white/15 text-white font-medium"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      }
                    `}
                    title={collapsed ? item.label : undefined}
                  >
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse button */}
      <div className="border-t border-white/10 p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition-colors text-sm"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className={`transition-transform ${collapsed ? "rotate-180" : ""}`}>
            ◀
          </span>
          {!collapsed && (
            <span className="text-xs">
              {locale === "bn" ? "সংকুচিত করুন" : "Collapse"}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
