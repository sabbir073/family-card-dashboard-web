"use client";

import { useMemo } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { grievanceList } from "@/lib/mock-data";
import {
  ComposedChart, Bar, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  MessageSquareWarning, AlertCircle, Clock, Timer,
  User, CheckCircle2, ShieldAlert, Eye,
} from "lucide-react";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#f42a41"];

const statusColors: Record<string, string> = {
  Open: "bg-blue-100 text-blue-800",
  "In Progress": "bg-yellow-100 text-yellow-800",
  Overdue: "bg-red-100 text-red-800",
  Resolved: "bg-green-100 text-green-800",
};

// Derive priority from SLA and category
function getPriority(item: (typeof grievanceList)[0]): string {
  if (item.slaRemaining < 0) return "High";
  if (item.category === "Data Correction" || item.category === "MFS Issue") return "High";
  if (item.category === "Payment Delay" || item.category === "Amount Dispute") return "Medium";
  return "Low";
}

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

// Generate 6-month inline grievance trend data
const monthlyGrievanceData = [
  { month: "Oct", New: 42, Resolved: 38, AvgResolution: 28 },
  { month: "Nov", New: 55, Resolved: 45, AvgResolution: 32 },
  { month: "Dec", New: 38, Resolved: 42, AvgResolution: 24 },
  { month: "Jan", New: 62, Resolved: 50, AvgResolution: 36 },
  { month: "Feb", New: 48, Resolved: 52, AvgResolution: 22 },
  { month: "Mar", New: 35, Resolved: 30, AvgResolution: 26 },
];

// Category breakdown for PieChart
const categoryData = [
  { name: "Payment Delay", value: 3, color: "#3b82f6" },
  { name: "Amount Dispute", value: 1, color: "#8b5cf6" },
  { name: "Eligibility", value: 2, color: "#ec4899" },
  { name: "Data Correction", value: 2, color: "#14b8a6" },
  { name: "MFS Issue", value: 1, color: "#f59e0b" },
  { name: "TCB Complaint", value: 1, color: "#f42a41" },
];


export default function GrievancesPage() {
  const t = useTranslation("common");

  const totalGrievances = grievanceList.length;
  const openGrievances = grievanceList.filter((g) => g.status === "Open").length;
  const inProgressGrievances = grievanceList.filter((g) => g.status === "In Progress").length;
  const overdueGrievances = grievanceList.filter((g) => g.status === "Overdue").length;

  // SLA Monitor data
  const slaOnTime = grievanceList.filter((g) => g.slaRemaining > 12).length;
  const slaWarning = grievanceList.filter((g) => g.slaRemaining > 0 && g.slaRemaining <= 12).length;
  const slaBreached = grievanceList.filter((g) => g.slaRemaining <= 0).length;

  const statCards = [
    { label: "Total Grievances", value: totalGrievances, icon: MessageSquareWarning, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
    { label: "Open", value: openGrievances, icon: AlertCircle, color: "#3b82f6", lightBg: "bg-[#3b82f6]/8" },
    { label: "In Progress", value: inProgressGrievances, icon: Clock, color: "#c8a951", lightBg: "bg-[#c8a951]/8" },
    { label: "Overdue", value: overdueGrievances, icon: Timer, color: "#f42a41", lightBg: "bg-[#f42a41]/8" },
  ];

  return (
    <div className="space-y-6">
      {/* Premium Gradient Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <MessageSquareWarning className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Grievance Management</h1>
          <p className="text-white/70 mt-1">
            Track, manage, and resolve beneficiary grievances with SLA monitoring
          </p>
        </div>
      </div>

      {/* Row 1: 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`h-14 w-14 rounded-2xl ${stat.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-7 w-7" style={{ color: stat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Monthly Grievance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={monthlyGrievanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="New" fill="#3b82f6" radius={[4, 4, 0, 0]} name="New Cases" />
                <Bar yAxisId="left" dataKey="Resolved" fill="#14b8a6" radius={[4, 4, 0, 0]} name="Resolved" />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="AvgResolution"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#f59e0b" }}
                  name="Avg Resolution (hrs)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Category Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: SLA Monitor */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
            <ShieldAlert className="h-4 w-4 text-[#1e3a5f]" />
          </div>
          SLA Compliance Monitor
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* On Time */}
          <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #10b981, #10b98188)" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-2xl bg-emerald-500/8 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="font-semibold text-gray-900">On Time</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">{slaOnTime}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${(slaOnTime / totalGrievances) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {Math.round((slaOnTime / totalGrievances) * 100)}% of total
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #f59e0b, #f59e0b88)" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-2xl bg-amber-500/8 flex items-center justify-center">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="font-semibold text-gray-900">Warning</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">{slaWarning}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${(slaWarning / totalGrievances) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {Math.round((slaWarning / totalGrievances) * 100)}% of total
              </p>
            </div>
          </div>

          {/* Breached */}
          <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #dc2626, #dc262688)" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-2xl bg-red-500/8 flex items-center justify-center">
                    <Timer className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="font-semibold text-gray-900">Breached</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">{slaBreached}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-red-500 transition-all duration-500"
                  style={{ width: `${(slaBreached / totalGrievances) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {Math.round((slaBreached / totalGrievances) * 100)}% of total
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Grievance Table */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
              <MessageSquareWarning className="h-4 w-4 text-[#1e3a5f]" />
            </div>
            Grievance List ({grievanceList.length} records)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead>Ticket</TableHead>
                <TableHead>Complainant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>{t("status", "Status")}</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grievanceList.map((g) => {
                const priority = getPriority(g);
                return (
                  <TableRow
                    key={g.id}
                    className={`transition-colors ${
                      g.slaRemaining < 0 ? "bg-red-50/50" : "hover:bg-[#1e3a5f]/5"
                    }`}
                  >
                    <TableCell className="font-mono text-sm font-medium">{g.ticket}</TableCell>
                    <TableCell className="font-medium">{g.beneficiary}</TableCell>
                    <TableCell className="text-sm">{g.category}</TableCell>
                    <TableCell>
                      <Badge className={`${priorityColors[priority]} rounded-full`}>{priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            g.slaRemaining < 0
                              ? "bg-red-500"
                              : g.slaRemaining < 12
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }`}
                        />
                        <span
                          className={`text-sm font-semibold ${
                            g.slaRemaining < 0
                              ? "text-red-600"
                              : g.slaRemaining < 12
                              ? "text-yellow-600"
                              : "text-green-600"
                          }`}
                        >
                          {g.slaRemaining < 0
                            ? `${Math.abs(g.slaRemaining)}h overdue`
                            : `${g.slaRemaining}h left`}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${statusColors[g.status]} rounded-full`}>{g.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-gray-400" />
                        <span className={g.assignedTo === "Unassigned" ? "text-gray-400 italic text-sm" : "text-sm"}>
                          {g.assignedTo}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl">
                        <Eye className="h-4 w-4 text-[#1e3a5f]" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
