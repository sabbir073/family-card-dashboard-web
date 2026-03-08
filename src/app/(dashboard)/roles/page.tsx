"use client";

import { useMemo } from "react";
import { useTranslation, useLocale } from "@/lib/i18n";
import { useRole } from "@/lib/rbac/hooks";
import {
  ROLE_HIERARCHY, ALL_ROLES, type RoleType, type RoleScope,
  Module, getPermissionLevel, type PermissionLevel, type ModuleType,
  getRoleLabel,
} from "@/lib/rbac/roles";
import { rbacMatrix } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip, Legend,
} from "recharts";
import {
  Shield, ShieldCheck, GitBranch, Crown, ArrowRight, Check, Minus,
  Eye as EyeIcon, Pencil,
} from "lucide-react";

// ── Constants ────────────────────────────────────────────────────────────────

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#006a4e"];

const SCOPE_STYLES: Record<RoleScope, { bg: string; text: string; label: string }> = {
  national: { bg: "bg-blue-100", text: "text-blue-800", label: "National" },
  district: { bg: "bg-amber-100", text: "text-amber-800", label: "District" },
  upazila: { bg: "bg-green-100", text: "text-green-800", label: "Upazila" },
};

const LEVEL_COLORS: Record<string, { bg: string; border: string; color: string }> = {
  "1": { bg: "from-red-500 to-red-600", border: "border-gray-100", color: "#ef4444" },
  "2": { bg: "from-purple-500 to-purple-600", border: "border-gray-100", color: "#a855f7" },
  "3": { bg: "from-indigo-500 to-indigo-600", border: "border-gray-100", color: "#6366f1" },
  "4": { bg: "from-blue-500 to-blue-600", border: "border-gray-100", color: "#3b82f6" },
  "5": { bg: "from-cyan-500 to-cyan-600", border: "border-gray-100", color: "#06b6d4" },
  "6": { bg: "from-teal-500 to-teal-600", border: "border-gray-100", color: "#14b8a6" },
  "7": { bg: "from-yellow-500 to-yellow-600", border: "border-gray-100", color: "#eab308" },
  "8": { bg: "from-green-500 to-green-600", border: "border-gray-100", color: "#22c55e" },
  "9": { bg: "from-gray-500 to-gray-600", border: "border-gray-100", color: "#6b7280" },
};

const ALL_MODULES: { key: ModuleType; label: string }[] = [
  { key: Module.NATIONAL_DASHBOARD, label: "National Dashboard" },
  { key: Module.DISTRICT_DASHBOARD, label: "District Dashboard" },
  { key: Module.BENEFICIARY_MANAGEMENT, label: "Beneficiary Mgmt" },
  { key: Module.PAYMENT_DISBURSEMENT, label: "Payments" },
  { key: Module.FRAUD_DETECTION, label: "Fraud Detection" },
  { key: Module.TCB_MANAGEMENT, label: "TCB Mgmt" },
  { key: Module.FIELD_OPERATIONS, label: "Field Ops" },
  { key: Module.SURVEYS, label: "Surveys" },
  { key: Module.GRIEVANCES, label: "Grievances" },
  { key: Module.DISASTER_MANAGEMENT, label: "Disaster Mgmt" },
  { key: Module.USER_MANAGEMENT, label: "User Mgmt" },
  { key: Module.ROLE_MANAGEMENT, label: "Role Mgmt" },
  { key: Module.AUDIT_LOG, label: "Audit Log" },
  { key: Module.SYSTEM_SETTINGS, label: "System Settings" },
  { key: Module.REPORTS, label: "Reports" },
  { key: Module.ANALYTICS, label: "Analytics" },
];

const sortedRoles = [...ALL_ROLES].sort((a, b) => {
  return (ROLE_HIERARCHY[a]?.level ?? 99) - (ROLE_HIERARCHY[b]?.level ?? 99);
});

// ── Permission cell ─────────────────────────────────────────────────────────

function PermissionCell({ level }: { level: PermissionLevel }) {
  if (level === "full") {
    return (
      <div className="flex items-center justify-center" title="Full Access">
        <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-sm shadow-emerald-200">
          <Check className="h-3.5 w-3.5 text-white" />
        </div>
      </div>
    );
  }
  if (level === "write") {
    return (
      <div className="flex items-center justify-center" title="Write Access">
        <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-sm shadow-blue-200">
          <Pencil className="h-3 w-3 text-white" />
        </div>
      </div>
    );
  }
  if (level === "read") {
    return (
      <div className="flex items-center justify-center" title="Read Only">
        <div className="h-6 w-6 rounded-lg border-2 border-amber-300 bg-amber-50 flex items-center justify-center">
          <EyeIcon className="h-3 w-3 text-amber-500" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center" title="No Access">
      <div className="h-6 w-6 rounded-lg bg-gray-50 flex items-center justify-center">
        <Minus className="h-3.5 w-3.5 text-gray-300" />
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function RolesPermissionsPage() {
  const t = useTranslation("admin");
  const { locale } = useLocale();
  const { role: currentUserRole } = useRole();

  const totalRoles = ALL_ROLES.length;
  const activeRoles = ALL_ROLES.filter(
    (r) => ROLE_HIERARCHY[r]?.canManage.length > 0
  ).length;
  const managementChains = ALL_ROLES.filter(
    (r) => ROLE_HIERARCHY[r]?.canManage.length > 0
  ).length;

  const radarData = useMemo(() => {
    const selectedRoles = currentUserRole
      ? [currentUserRole, ...ALL_ROLES.filter((r) => r !== currentUserRole).slice(0, 2)]
      : ALL_ROLES.slice(0, 3);

    return ALL_MODULES.slice(0, 10).map((mod) => {
      const entry: Record<string, string | number> = { module: mod.label };
      selectedRoles.forEach((r) => {
        const level = getPermissionLevel(r, mod.key);
        entry[getRoleLabel(r, "en")] =
          level === "full" ? 3 : level === "write" ? 2 : level === "read" ? 1 : 0;
      });
      return entry;
    });
  }, [currentUserRole]);

  const radarRoleKeys = currentUserRole
    ? [currentUserRole, ...ALL_ROLES.filter((r) => r !== currentUserRole).slice(0, 2)]
    : ALL_ROLES.slice(0, 3);

  const statCards = [
    {
      label: t("totalRoles", "Total Roles"),
      value: totalRoles,
      icon: Shield,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
    },
    {
      label: t("activeRoles", "Active Roles"),
      value: activeRoles,
      icon: ShieldCheck,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
    },
    {
      label: t("managementChains", "Mgmt Chains"),
      value: managementChains,
      icon: GitBranch,
      color: "#7c3aed",
      lightBg: "bg-[#7c3aed]/8",
    },
    {
      label: t("yourRole", "Your Role"),
      value: currentUserRole
        ? ROLE_HIERARCHY[currentUserRole]?.labelEn ?? currentUserRole
        : "N/A",
      icon: Crown,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      isText: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Shield className="h-5 w-5" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm rounded-full">
              RBAC System
            </Badge>
          </div>
          <h1 className="text-2xl font-bold">{t("roleManagement", "Roles & Permissions")}</h1>
          <p className="text-white/70 mt-1">{t("roleHierarchy", "View role hierarchy, permissions, and access scope")}</p>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}88)` }} />
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{card.label}</p>
                    <p className={`font-bold mt-1 tracking-tight text-gray-900 ${card.isText ? "text-xl" : "text-3xl"}`}>
                      {card.value}
                    </p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" style={{ color: card.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Visual Hierarchy Flow */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <GitBranch className="h-5 w-5" />
            {t("roleHierarchy", "Role Hierarchy")} (L1 - L9)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sortedRoles.map((roleKey) => {
              const entry = ROLE_HIERARCHY[roleKey];
              if (!entry) return null;
              const isCurrentRole = currentUserRole === roleKey;
              const levelStyle = LEVEL_COLORS[String(entry.level)] || LEVEL_COLORS["9"];
              const scopeStyle = SCOPE_STYLES[entry.scope];

              return (
                <div
                  key={roleKey}
                  className={`group relative rounded-2xl border overflow-hidden p-5 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-default ${
                    isCurrentRole
                      ? "border-[#006a4e] shadow-lg shadow-[#006a4e]/20 ring-1 ring-[#006a4e]/20 bg-white"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  {/* Top accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                    style={{ background: `linear-gradient(90deg, ${levelStyle.color}, ${levelStyle.color}88)` }}
                  />

                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${levelStyle.bg} text-white text-xs font-bold shadow-md`}
                    >
                      {entry.level}
                    </span>
                    <Badge className={`text-[10px] px-2 py-0.5 rounded-full ${scopeStyle.bg} ${scopeStyle.text}`}>
                      {scopeStyle.label}
                    </Badge>
                  </div>
                  <p className="text-sm font-bold text-gray-900 leading-tight">
                    {locale === "bn" ? entry.labelBn : entry.labelEn}
                  </p>
                  <p className="mt-0.5 text-[11px] text-gray-500">
                    {locale === "bn" ? entry.labelEn : entry.labelBn}
                  </p>
                  {isCurrentRole && (
                    <div className="mt-3">
                      <Badge className="bg-[#006a4e] text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                        {t("yourRole", "You")}
                      </Badge>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Row 3: Permission Matrix */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Shield className="h-5 w-5" />
            {t("permissionMatrix", "Permission Matrix")}
          </CardTitle>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 items-center justify-center shadow-sm"><Check className="h-3 w-3 text-white" /></span>
              Full
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 items-center justify-center shadow-sm"><Pencil className="h-2.5 w-2.5 text-white" /></span>
              Write
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 rounded-lg border-2 border-amber-300 bg-amber-50 items-center justify-center"><EyeIcon className="h-2.5 w-2.5 text-amber-500" /></span>
              Read
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 rounded-lg bg-gray-50 items-center justify-center"><Minus className="h-3 w-3 text-gray-300" /></span>
              None
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <th className="sticky left-0 z-10 bg-gray-50 px-4 py-3.5 text-left font-semibold text-gray-700 min-w-[160px]">
                    Module
                  </th>
                  {sortedRoles.map((roleKey) => {
                    const entry = ROLE_HIERARCHY[roleKey];
                    const isCurrentRole = currentUserRole === roleKey;
                    return (
                      <th
                        key={roleKey}
                        className={`px-2 py-3.5 text-center font-medium text-xs whitespace-nowrap ${
                          isCurrentRole ? "bg-[#006a4e]/5" : ""
                        }`}
                      >
                        <span className={isCurrentRole ? "text-[#006a4e] font-bold" : "text-gray-600"}>
                          {entry?.labelEn?.split(" ")[0] ?? roleKey}
                        </span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {ALL_MODULES.map((mod, rowIdx) => (
                  <tr
                    key={mod.key}
                    className={`border-b border-gray-50 transition-colors hover:bg-[#1e3a5f]/5 ${
                      rowIdx % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                    }`}
                  >
                    <td className="sticky left-0 z-10 bg-inherit px-4 py-3 font-medium text-gray-800 min-w-[160px]">
                      {mod.label}
                    </td>
                    {sortedRoles.map((roleKey) => {
                      const isCurrentRole = currentUserRole === roleKey;
                      const level = getPermissionLevel(roleKey, mod.key);
                      return (
                        <td
                          key={roleKey}
                          className={`px-2 py-3 ${isCurrentRole ? "bg-[#006a4e]/5" : ""}`}
                        >
                          <PermissionCell level={level} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Radar Chart */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <ShieldCheck className="h-5 w-5" />
            {t("roleScopeVisualization", "Role Access Comparison")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="module"
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 3]}
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                  tickCount={4}
                />
                {radarRoleKeys.map((roleKey, idx) => (
                  <Radar
                    key={roleKey}
                    name={getRoleLabel(roleKey, "en")}
                    dataKey={getRoleLabel(roleKey, "en")}
                    stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                    fill={CHART_COLORS[idx % CHART_COLORS.length]}
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                ))}
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "8px" }}
                  formatter={(value: string) => (
                    <span className="text-sm text-gray-700">{value}</span>
                  )}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
