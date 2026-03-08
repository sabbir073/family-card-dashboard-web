"use client";

import { useState, useMemo } from "react";
import { useTranslation } from "@/lib/i18n";
import { auditLog } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import {
  Activity, LogIn, Database, Server, Search, Download,
  TrendingUp, ChevronLeft, ChevronRight, Shield,
} from "lucide-react";

// ── Constants ────────────────────────────────────────────────────────────────

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#006a4e"];

const ACTION_BADGE: Record<string, { bg: string; text: string }> = {
  CREATE: { bg: "bg-emerald-100", text: "text-emerald-800" },
  UPDATE: { bg: "bg-blue-100", text: "text-blue-800" },
  DELETE: { bg: "bg-red-100", text: "text-red-800" },
  LOGIN: { bg: "bg-purple-100", text: "text-purple-800" },
  APPROVE: { bg: "bg-teal-100", text: "text-teal-800" },
  REJECT: { bg: "bg-rose-100", text: "text-rose-800" },
  SYNC: { bg: "bg-orange-100", text: "text-orange-800" },
  EXPORT: { bg: "bg-amber-100", text: "text-amber-800" },
  VERIFY: { bg: "bg-cyan-100", text: "text-cyan-800" },
  BACKUP: { bg: "bg-gray-100", text: "text-gray-800" },
  CRON: { bg: "bg-gray-100", text: "text-gray-700" },
};

const activityTimeline = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  return {
    day: `Mar ${day}`,
    logins: Math.floor(Math.random() * 30 + 20),
    dataChanges: Math.floor(Math.random() * 25 + 10),
    system: Math.floor(Math.random() * 10 + 3),
  };
});

const actionDistribution = [
  { name: "LOGIN", value: 312 },
  { name: "CREATE", value: 187 },
  { name: "UPDATE", value: 256 },
  { name: "DELETE", value: 34 },
  { name: "APPROVE", value: 89 },
  { name: "SYNC", value: 145 },
];

const moduleEvents = [
  { module: "Beneficiary", events: 245 },
  { module: "Survey", events: 189 },
  { module: "Auth", events: 312 },
  { module: "TCB", events: 156 },
  { module: "Disbursement", events: 134 },
  { module: "Reports", events: 98 },
  { module: "System", events: 67 },
  { module: "Mobile", events: 201 },
];

const PAGE_SIZE = 8;

// ── Main page ────────────────────────────────────────────────────────────────

export default function AuditLogPage() {
  const t = useTranslation("admin");
  const tc = useTranslation("common");

  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const actions = useMemo(() => [...new Set(auditLog.map((l) => l.action))], []);
  const modules = useMemo(() => [...new Set(auditLog.map((l) => l.module))], []);

  const filtered = useMemo(() => {
    return auditLog.filter((log) => {
      if (actionFilter !== "all" && log.action !== actionFilter) return false;
      if (moduleFilter !== "all" && log.module !== moduleFilter) return false;
      if (search) {
        const term = search.toLowerCase();
        if (
          !log.user.toLowerCase().includes(term) &&
          !log.details.toLowerCase().includes(term)
        )
          return false;
      }
      return true;
    });
  }, [search, actionFilter, moduleFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagedLogs = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const totalEvents = auditLog.length;
  const loginEvents = auditLog.filter((l) => l.action === "LOGIN").length;
  const dataChanges = auditLog.filter((l) =>
    ["CREATE", "UPDATE", "DELETE", "APPROVE", "REJECT"].includes(l.action)
  ).length;
  const systemEvents = auditLog.filter((l) =>
    ["BACKUP", "CRON", "SYNC"].includes(l.action)
  ).length;

  const statCards = [
    { label: t("totalEvents", "Total Events"), value: totalEvents, icon: Activity, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
    { label: t("loginEvents", "Login Events"), value: loginEvents, icon: LogIn, color: "#7c3aed", lightBg: "bg-[#7c3aed]/8" },
    { label: t("dataChanges", "Data Changes"), value: dataChanges, icon: Database, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
    { label: t("systemEvents", "System Events"), value: systemEvents, icon: Server, color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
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
              Security
            </Badge>
          </div>
          <h1 className="text-2xl font-bold">{t("auditLog", "Audit Log")}</h1>
          <p className="text-white/70 mt-1">{t("auditDescription", "Monitor all system activities and user actions")}</p>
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
                    <p className="text-3xl font-bold tracking-tight mt-1 text-gray-900">{card.value}</p>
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

      {/* Row 2: Activity Timeline */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Activity className="h-5 w-5" />
            {t("activityTimeline", "Activity Timeline (Last 30 Days)")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityTimeline}>
                <defs>
                  <linearGradient id="gradLogins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradData" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradSystem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} interval={4} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: "8px" }} />
                <Area type="monotone" dataKey="logins" name="Logins" stroke="#8b5cf6" fill="url(#gradLogins)" strokeWidth={2} />
                <Area type="monotone" dataKey="dataChanges" name="Data Changes" stroke="#3b82f6" fill="url(#gradData)" strokeWidth={2} />
                <Area type="monotone" dataKey="system" name="System" stroke="#14b8a6" fill="url(#gradSystem)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 3: Action distribution + Module events */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-[#1e3a5f] text-base">
              {t("actionDistribution", "Action Type Breakdown")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={actionDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={2}
                    stroke="#fff"
                    label={({ name, percent }) =>
                      `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                  >
                    {actionDistribution.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-[#1e3a5f] text-base">
              {t("eventsByModule", "Events by Module (Top 8)")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={moduleEvents} layout="vertical">
                  <defs>
                    <linearGradient id="auditBarGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1e3a5f" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis
                    dataKey="module"
                    type="category"
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    width={90}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Bar dataKey="events" name="Events" fill="url(#auditBarGrad)" radius={[0, 8, 8, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Filters */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardContent className="flex flex-wrap items-center gap-3 p-5">
          <div className="relative min-w-[220px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t("searchAudit", "Search by user or details...")}
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 pl-10 pr-4 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 focus:bg-white"
            />
          </div>
          <select
            value={actionFilter}
            onChange={(e) => { setActionFilter(e.target.value); setPage(1); }}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          >
            <option value="all">{t("auditAction", "Action")} - All</option>
            {actions.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <select
            value={moduleFilter}
            onChange={(e) => { setModuleFilter(e.target.value); setPage(1); }}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          >
            <option value="all">Module - All</option>
            {modules.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          />
          <span className="text-gray-400 text-sm">to</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 text-sm outline-none transition-all focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20"
          />
          <Button variant="outline" className="ml-auto rounded-xl gap-2 hover:bg-[#1e3a5f] hover:text-white transition-colors">
            <Download className="h-4 w-4" />
            {tc("export", "Export")}
          </Button>
        </CardContent>
      </Card>

      {/* Row 5: Audit Log Table */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead className="font-semibold">{t("auditTimestamp", "Timestamp")}</TableHead>
                <TableHead className="font-semibold">{t("auditUser", "User")}</TableHead>
                <TableHead className="font-semibold">{t("auditAction", "Action")}</TableHead>
                <TableHead className="font-semibold">Module</TableHead>
                <TableHead className="font-semibold">{t("auditDetails", "Details")}</TableHead>
                <TableHead className="font-semibold">{t("auditIp", "IP Address")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pagedLogs.map((log, idx) => {
                const actionStyle = ACTION_BADGE[log.action] || { bg: "bg-gray-100", text: "text-gray-800" };
                const isEven = idx % 2 === 0;

                return (
                  <TableRow
                    key={log.id}
                    className={`group transition-all duration-200 hover:bg-[#1e3a5f]/5 ${
                      isEven ? "" : "bg-gray-50/40"
                    }`}
                  >
                    <TableCell className="font-mono text-xs text-gray-600 whitespace-nowrap">
                      {log.timestamp}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#3b82f6] text-[10px] font-bold text-white shadow-sm">
                          {getInitials(log.user)}
                        </div>
                        <span className="font-medium text-gray-900 text-sm">{log.user}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${actionStyle.bg} ${actionStyle.text}`}>
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-700">{log.module}</TableCell>
                    <TableCell className="max-w-[280px] truncate text-sm text-gray-500" title={log.details}>
                      {log.details}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-gray-500">{log.ip}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400">
              {t("noAuditResults", "No audit entries match your filters.")}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t px-5 py-4">
              <p className="text-sm text-gray-500">
                {t("showing", "Showing")} {(page - 1) * PAGE_SIZE + 1}-
                {Math.min(page * PAGE_SIZE, filtered.length)} {t("of", "of")} {filtered.length}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`h-9 w-9 rounded-xl text-sm font-medium transition ${
                      p === page
                        ? "bg-[#1e3a5f] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
