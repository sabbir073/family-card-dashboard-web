"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  monthlyDisbursementTrend,
  recentFraudAlerts,
  griScoreByDistrict,
} from "@/lib/mock-data";
import {
  Users,
  Banknote,
  ShieldAlert,
  FolderKanban,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  RadialBarChart,
  RadialBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

/* ---------- local chart data ---------- */

const programDistribution = [
  { name: "Family Card", value: 35, color: "#1e3a5f" },
  { name: "Old Age", value: 25, color: "#006a4e" },
  { name: "Widow", value: 15, color: "#c8a951" },
  { name: "Disability", value: 10, color: "#3b82f6" },
  { name: "Others", value: 15, color: "#8b5cf6" },
];

const fraudByDistrict = [
  { district: "Dhaka", alerts: 2340, resolution: 72 },
  { district: "Chattogram", alerts: 1980, resolution: 68 },
  { district: "Rajshahi", alerts: 1650, resolution: 82 },
  { district: "Khulna", alerts: 1420, resolution: 78 },
  { district: "Barishal", alerts: 1180, resolution: 85 },
  { district: "Sylhet", alerts: 1350, resolution: 63 },
  { district: "Rangpur", alerts: 1530, resolution: 75 },
  { district: "Mymensingh", alerts: 1000, resolution: 88 },
];

const cycleProgressData = [
  { name: "Progress", value: 68, fill: "#006a4e" },
];

const severityDot: Record<string, string> = {
  Critical: "bg-red-500",
  High: "bg-orange-500",
  Medium: "bg-yellow-500",
  Low: "bg-blue-400",
};

const severityBadge: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-orange-100 text-orange-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const statusBadge: Record<string, string> = {
  Open: "bg-slate-100 text-slate-700",
  Investigating: "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
};

/* ---------- animated counter ---------- */

function useAnimatedNumber(target: number, duration = 1200) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCurrent(target);
        clearInterval(timer);
      } else {
        setCurrent(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return current;
}

/* ---------- custom tooltip for area chart ---------- */

function DisbursementTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-white px-4 py-3 shadow-lg">
      <p className="text-sm font-semibold text-[#1e3a5f]">{label}</p>
      <p className="text-sm text-gray-600 mt-1">
        Disbursed:{" "}
        <span className="font-bold text-[#006a4e]">
          &#2547;{payload[0].value}M
        </span>
      </p>
    </div>
  );
}

/* ---------- custom tooltip for composed chart ---------- */

function FraudTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-white px-4 py-3 shadow-lg">
      <p className="text-sm font-semibold text-[#1e3a5f] mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-sm text-gray-600">
          {entry.dataKey === "alerts" ? "Fraud Alerts" : "Resolution Rate"}:{" "}
          <span className="font-bold">
            {entry.dataKey === "resolution"
              ? `${entry.value}%`
              : entry.value.toLocaleString()}
          </span>
        </p>
      ))}
    </div>
  );
}

/* ---------- GRI score bar color ---------- */

function getGriColor(score: number) {
  if (score >= 70) return "#006a4e";
  if (score >= 50) return "#c8a951";
  return "#f42a41";
}

/* ========== PAGE COMPONENT ========== */

export default function NationalDashboardPage() {
  const t = useTranslation("national");
  const tc = useTranslation("common");

  const totalFamilies = useAnimatedNumber(20000000);
  const totalDisbursed = useAnimatedNumber(452, 1400);
  const fraudDetected = useAnimatedNumber(12450);
  const activePrograms = useAnimatedNumber(15, 800);

  const statCards = [
    {
      title: t("totalFamilies"),
      value: totalFamilies.toLocaleString("en-IN"),
      icon: Users,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      borderColor: "border-[#1e3a5f]/20",
      trend: "+3.2%",
      trendUp: true,
      sparkline: [30, 45, 35, 50, 40, 60, 55, 70, 65, 80, 75, 85],
    },
    {
      title: t("totalDisbursed"),
      value: `\u09F3${(totalDisbursed / 10).toFixed(1)}B`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      borderColor: "border-[#006a4e]/20",
      trend: "+5.8%",
      trendUp: true,
      sparkline: [20, 35, 30, 45, 40, 55, 50, 65, 60, 75, 70, 82],
    },
    {
      title: t("fraudDetected"),
      value: fraudDetected.toLocaleString("en-IN"),
      icon: ShieldAlert,
      color: "#dc2626",
      lightBg: "bg-red-500/8",
      borderColor: "border-red-500/20",
      trend: "-2.1%",
      trendUp: false,
      sparkline: [80, 75, 85, 70, 65, 60, 72, 58, 55, 50, 48, 45],
    },
    {
      title: t("activeBeneficiaries", "Active Programs"),
      value: activePrograms.toString(),
      icon: FolderKanban,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      borderColor: "border-[#c8a951]/20",
      trend: "+2",
      trendUp: true,
      sparkline: [10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15],
    },
  ];

  const griDataSorted = [...griScoreByDistrict].sort(
    (a, b) => b.score - a.score
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-white/70 mt-1">{t("subtitle")}</p>
        </div>
      </div>

      {/* Row 1: Animated Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          const sparkMax = Math.max(...stat.sparkline);
          return (
            <Card
              key={stat.title}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }}
              />

              <CardContent className="p-5 pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-5 w-5" style={{ color: stat.color }} />
                  </div>
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      stat.trendUp
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {stat.trendUp ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {stat.trend}
                  </div>
                </div>

                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 tracking-tight mb-3">{stat.value}</p>

                {/* Mini sparkline */}
                <div className="flex items-end gap-[3px] h-8 mt-auto">
                  {stat.sparkline.map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm transition-all duration-300 group-hover:opacity-100"
                      style={{
                        height: `${(v / sparkMax) * 100}%`,
                        backgroundColor: i === stat.sparkline.length - 1 ? stat.color : `${stat.color}25`,
                        opacity: 0.6 + (i / stat.sparkline.length) * 0.4,
                      }}
                    />
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-2">vs last month</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Row 2: Area Chart + Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Disbursement Trend */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
              <Activity className="h-5 w-5" />
              {t("disbursementTrend")}
            </CardTitle>
            <CardDescription>
              Monthly disbursement amounts for the current fiscal year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyDisbursementTrend}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="disbursementGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#006a4e"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="#006a4e"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}M`}
                  />
                  <Tooltip content={<DisbursementTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#006a4e"
                    strokeWidth={2.5}
                    fill="url(#disbursementGradient)"
                    dot={{ fill: "#006a4e", strokeWidth: 2, r: 4 }}
                    activeDot={{
                      r: 6,
                      fill: "#006a4e",
                      stroke: "#fff",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Program Distribution Pie */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">
              Program Distribution
            </CardTitle>
            <CardDescription>
              Beneficiary allocation by program type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={programDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {programDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [
                      `${value}%`,
                      name,
                    ]}
                    contentStyle={{
                      borderRadius: "16px",
                      border: "1px solid #e5e7eb",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend below chart */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              {programDistribution.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs text-gray-600 truncate">
                    {entry.name}{" "}
                    <span className="font-semibold">{entry.value}%</span>
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: GRI Bar Chart + Radial Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRI Score by District */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">
              GRI Score by District
            </CardTitle>
            <CardDescription>
              Grievance Redressal Index -- higher is better
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={griDataSorted}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="district"
                    tick={{ fontSize: 12, fill: "#374151" }}
                    axisLine={false}
                    tickLine={false}
                    width={90}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "1px solid #e5e7eb",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                    formatter={(value) => [
                      `${value}/100`,
                      "GRI Score",
                    ]}
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                    {griDataSorted.map((entry, index) => (
                      <Cell
                        key={`gri-${index}`}
                        fill={getGriColor(entry.score)}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Disbursement Cycle Radial */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
              <TrendingUp className="h-5 w-5 text-[#006a4e]" />
              Disbursement Cycle
            </CardTitle>
            <CardDescription>March 2026 cycle progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="85%"
                  startAngle={180}
                  endAngle={0}
                  data={cycleProgressData}
                >
                  <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    tick={false}
                    angleAxisId={0}
                  />
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    fill="#006a4e"
                    background={{ fill: "#e5e7eb" }}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center -mt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#006a4e]">68%</p>
                  <p className="text-xs text-gray-500">Complete</p>
                </div>
              </div>
            </div>

            {/* Phase labels */}
            <div className="space-y-2 mt-2">
              {[
                { label: "Eligibility Check", done: true },
                { label: "Review & Audit", done: true },
                { label: "Batch Creation", done: true },
                { label: "Approval", active: true },
                { label: "Processing", done: false },
                { label: "Complete", done: false },
              ].map((phase) => (
                <div
                  key={phase.label}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        phase.done
                          ? "bg-[#006a4e]"
                          : phase.active
                            ? "bg-blue-500 animate-pulse"
                            : "bg-gray-300"
                      }`}
                    />
                    <span
                      className={
                        phase.done
                          ? "text-gray-700"
                          : phase.active
                            ? "text-blue-700 font-medium"
                            : "text-gray-400"
                      }
                    >
                      {phase.label}
                    </span>
                  </div>
                  <Badge
                    className={`rounded-full ${
                      phase.done
                        ? "bg-green-100 text-green-800"
                        : phase.active
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {phase.done
                      ? tc("status", "Done")
                      : phase.active
                        ? "In Progress"
                        : tc("status", "Pending")}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Fraud Alerts by District (Composed) */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">
            Fraud Alerts & Resolution Rate by Division
          </CardTitle>
          <CardDescription>
            Fraud alert counts (bars) overlaid with resolution percentage (line)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={fraudByDistrict}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="fraudBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#f42a41"
                      stopOpacity={0.9}
                    />
                    <stop
                      offset="100%"
                      stopColor="#f42a41"
                      stopOpacity={0.5}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                  vertical={false}
                />
                <XAxis
                  dataKey="district"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<FraudTooltip />} />
                <Legend
                  verticalAlign="top"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12 }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="alerts"
                  name="Fraud Alerts"
                  fill="url(#fraudBarGradient)"
                  radius={[6, 6, 0, 0]}
                  barSize={32}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="resolution"
                  name="Resolution Rate"
                  stroke="#006a4e"
                  strokeWidth={2.5}
                  dot={{ fill: "#006a4e", r: 4 }}
                  activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 5: Recent Fraud Alerts Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-[#1e3a5f]">
              {t("fraudAlertsSummary")}
            </CardTitle>
            <CardDescription>
              Latest fraud detection events requiring attention
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-1">
            View All <ArrowRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4 pl-4">
                    ID
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4">
                    Type
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4">
                    District
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4">
                    Severity
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4">
                    Date
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider pb-3 pt-3 pr-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentFraudAlerts.slice(0, 5).map((alert) => (
                  <tr
                    key={alert.id}
                    className="border-b border-gray-50 hover:bg-[#1e3a5f]/5 transition-colors duration-200 cursor-pointer"
                  >
                    <td className="py-3.5 pr-4 pl-4">
                      <span className="text-sm font-mono text-gray-600">
                        {alert.id}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-sm font-medium text-gray-800">
                        {alert.type}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-sm text-gray-600">
                        {alert.district}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${severityDot[alert.severity]}`}
                        />
                        <Badge className={`rounded-full ${severityBadge[alert.severity]}`}>
                          {alert.severity}
                        </Badge>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-sm text-gray-500">
                        {alert.date}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <Badge className={`rounded-full ${statusBadge[alert.status]}`}>
                        {alert.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
