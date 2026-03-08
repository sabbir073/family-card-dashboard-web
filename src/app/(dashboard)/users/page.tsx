"use client";

import { useState, useMemo } from "react";
import { useTranslation } from "@/lib/i18n";
import { useRole, useManageableRoles, useCanManageUser } from "@/lib/rbac/hooks";
import { hasPermission, Module, getRoleLabel, ALL_ROLES, type RoleType } from "@/lib/rbac/roles";
import { users } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
} from "recharts";
import {
  Users, UserCheck, UserX, Clock, Search, Plus, Eye, Pencil,
  Ban, Shield, Activity,
} from "lucide-react";
import Link from "next/link";

// ── Constants ────────────────────────────────────────────────────────────────

const CHART_COLORS = [
  "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b",
  "#006a4e", "#ef4444", "#6366f1", "#f97316", "#84cc16",
];

const ROLE_BADGE_COLORS: Record<string, string> = {
  super_admin: "bg-red-100 text-red-800",
  secretary: "bg-purple-100 text-purple-800",
  director: "bg-indigo-100 text-indigo-800",
  dc: "bg-blue-100 text-blue-800",
  uno: "bg-cyan-100 text-cyan-800",
  sso: "bg-teal-100 text-teal-800",
  tcb_manager: "bg-orange-100 text-orange-800",
  field_officer: "bg-green-100 text-green-800",
  analyst: "bg-yellow-100 text-yellow-800",
  beneficiary: "bg-gray-100 text-gray-700",
};

const STATUS_DOT: Record<string, string> = {
  Active: "bg-emerald-500",
  Inactive: "bg-gray-400",
  Pending: "bg-amber-400",
};

const STATUS_TEXT: Record<string, string> = {
  Active: "text-emerald-700",
  Inactive: "text-gray-500",
  Pending: "text-amber-700",
};

const userActivityTimeline = [
  { time: "11:45 AM", user: "Rahim Uddin", action: "Registered new beneficiary", color: "bg-emerald-500" },
  { time: "11:30 AM", user: "Ayesha Siddiq", action: "Approved survey SRV-003", color: "bg-blue-500" },
  { time: "10:15 AM", user: "Dr. Rahman Khan", action: "Updated FVS threshold configuration", color: "bg-purple-500" },
  { time: "09:30 AM", user: "Shamim Ahmed", action: "Verified TCB distribution point", color: "bg-orange-500" },
  { time: "09:00 AM", user: "Fatima Begum", action: "Submitted field survey", color: "bg-teal-500" },
];

// ── Row action sub-component ─────────────────────────────────────────────────

function UserRowActions({ targetUser }: { targetUser: (typeof users)[number] }) {
  const { canManage } = useCanManageUser({
    role: targetUser.roleKey,
    district_id: targetUser.district_id,
    upazila_id: targetUser.upazila_id,
  });

  return (
    <div className="flex items-center justify-end gap-1">
      <Link href={`/users/${targetUser.id}`}>
        <button
          title="View"
          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
        >
          <Eye className="h-4 w-4" />
        </button>
      </Link>
      {canManage && (
        <>
          <button
            title="Edit"
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-amber-50 hover:text-amber-600"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            title="Deactivate"
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Ban className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}

// ── Main page component ──────────────────────────────────────────────────────

export default function UserManagementPage() {
  const t = useTranslation("admin");
  const tc = useTranslation("common");
  const { role } = useRole();
  const { manageableRoles } = useManageableRoles();
  const canManageUsers = role ? hasPermission(role, Module.USER_MANAGEMENT) : false;

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Computed stats
  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === "Active").length;
  const inactiveUsers = users.filter((u) => u.status === "Inactive").length;
  const pendingUsers = totalUsers - activeUsers - inactiveUsers;

  // Role distribution for pie chart
  const roleDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    users.forEach((u) => {
      counts[u.role] = (counts[u.role] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  // Filtered users for table
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "all" || u.roleKey === roleFilter;
      const matchStatus = statusFilter === "all" || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [search, roleFilter, statusFilter]);

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  // Stat card definitions
  const statCards = [
    {
      label: t("totalUsers", "Total Users"),
      value: totalUsers,
      icon: Users,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
    },
    {
      label: t("activeUsers", "Active Users"),
      value: activeUsers,
      icon: UserCheck,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
    },
    {
      label: t("inactiveUsers", "Inactive"),
      value: inactiveUsers,
      icon: UserX,
      color: "#6b7280",
      lightBg: "bg-gray-500/8",
    },
    {
      label: t("pendingVerification", "Pending Verification"),
      value: pendingUsers,
      icon: Clock,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
    },
  ];

  return (
    <div className="space-y-6 p-2 md:p-6">
      {/* Page header — gradient banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        {/* Decorative circles */}
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-4 right-16 h-20 w-20 rounded-full bg-white/5" />
        <div className="absolute left-1/3 top-0 h-16 w-16 rounded-full bg-white/5" />
        <div className="relative">
          <h1 className="text-2xl font-bold">{t("userManagement", "User Management")}</h1>
          <p className="mt-1 text-sm text-white/70">{t("manageUsersDescription", "View and manage all system users, roles, and access")}</p>
        </div>
      </div>

      {/* ── Row 1: Stat cards ── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}88)` }} />
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${card.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" style={{ color: card.color }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{card.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Row 2: Role distribution pie chart ── */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Shield className="h-5 w-5" />
            {t("roleDistribution", "User Role Distribution")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={115}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="#fff"
                  label={({ name, percent }) =>
                    `${name ?? ""} (${((percent ?? 0) * 100).toFixed(0)}%)`
                  }
                >
                  {roleDistribution.map((_, idx) => (
                    <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "12px" }}
                  formatter={(value: string) => (
                    <span className="text-sm text-gray-700">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* ── Row 3: Action bar (Search / Filter) ── */}
      <Card className="rounded-2xl border-0 shadow-lg">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          {/* Search */}
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t("searchUsers", "Search users...")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 pl-10 pr-4 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
            />
          </div>

          {/* Role filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          >
            <option value="all">{tc("allRoles", "All Roles")}</option>
            {ALL_ROLES.map((r) => (
              <option key={r} value={r}>{getRoleLabel(r, "en")}</option>
            ))}
          </select>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          >
            <option value="all">{tc("allStatuses", "All Statuses")}</option>
            <option value="Active">{tc("active", "Active")}</option>
            <option value="Inactive">{tc("inactive", "Inactive")}</option>
          </select>

          {/* Add user button */}
          {canManageUsers && (
            <Button
              onClick={() => setDialogOpen(true)}
              className="ml-auto rounded-xl bg-[#006a4e] text-white hover:bg-[#006a4e]/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              {t("addUser", "Add User")}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* ── Row 4: Users table ── */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead className="font-semibold">{tc("user", "User")}</TableHead>
                <TableHead className="font-semibold">{t("userRole", "Role")}</TableHead>
                <TableHead className="font-semibold">{tc("district", "District")}</TableHead>
                <TableHead className="font-semibold">{tc("status", "Status")}</TableHead>
                <TableHead className="font-semibold">{t("lastActive", "Last Login")}</TableHead>
                <TableHead className="text-right font-semibold">{tc("actions", "Actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => {
                const dotColor = STATUS_DOT[user.status] || STATUS_DOT.Active;
                const textColor = STATUS_TEXT[user.status] || STATUS_TEXT.Active;
                const roleBadge = ROLE_BADGE_COLORS[user.roleKey] || "bg-gray-100 text-gray-700";

                return (
                  <TableRow
                    key={user.id}
                    className="hover:bg-[#1e3a5f]/5 transition-colors duration-200"
                  >
                    {/* Avatar + Name + Email */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1e3a5f] to-[#3b82f6] text-xs font-bold text-white shadow">
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Role badge */}
                    <TableCell>
                      <Badge className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${roleBadge}`}>
                        {user.role}
                      </Badge>
                    </TableCell>

                    {/* District */}
                    <TableCell className="text-gray-700">{user.district}</TableCell>

                    {/* Status */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`inline-block h-2.5 w-2.5 rounded-full ${dotColor}`} />
                        <span className={`text-sm font-medium ${textColor}`}>{user.status}</span>
                      </div>
                    </TableCell>

                    {/* Last Login */}
                    <TableCell className="text-sm text-gray-500">{user.lastLogin}</TableCell>

                    {/* Actions */}
                    <TableCell>
                      <UserRowActions targetUser={user} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          {filteredUsers.length === 0 && (
            <div className="py-12 text-center text-gray-400">
              {t("noUsersFound", "No users found matching your filters.")}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Row 5: User activity timeline ── */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Activity className="h-5 w-5" />
            {t("recentActivity", "Recent User Activity")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative space-y-0">
            {userActivityTimeline.map((item, idx) => (
              <div key={idx} className="relative flex gap-4 pb-6 last:pb-0">
                {/* Vertical connector line */}
                {idx < userActivityTimeline.length - 1 && (
                  <div className="absolute left-[11px] top-6 h-full w-0.5 bg-gray-200" />
                )}
                {/* Dot */}
                <div
                  className={`relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-md ${item.color}`}
                >
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
                {/* Content */}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{item.user}</p>
                  <p className="text-sm text-gray-600">{item.action}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── Create User Dialog ── */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1e3a5f]">
              {t("addUser", "Create New User")}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {tc("name", "Full Name")} *
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {tc("email", "Email")} *
              </label>
              <input
                type="email"
                placeholder="email@gov.bd"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {t("userRole", "Role")} *
                </label>
                <select className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20">
                  <option value="">Select role...</option>
                  {manageableRoles.map((r) => (
                    <option key={r} value={r}>{getRoleLabel(r as RoleType, "en")}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {tc("district", "District")} *
                </label>
                <select className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20">
                  <option value="">Select district...</option>
                  <option value="dhaka">Dhaka</option>
                  <option value="chittagong">Chittagong</option>
                  <option value="rajshahi">Rajshahi</option>
                  <option value="sylhet">Sylhet</option>
                  <option value="khulna">Khulna</option>
                  <option value="barisal">Barisal</option>
                  <option value="rangpur">Rangpur</option>
                  <option value="mymensingh">Mymensingh</option>
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+880 1XXX XXXXXX"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-xl">
              {tc("cancel", "Cancel")}
            </Button>
            <Button
              onClick={() => setDialogOpen(false)}
              className="rounded-xl bg-[#006a4e] text-white hover:bg-[#006a4e]/90"
            >
              {tc("create", "Create User")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
