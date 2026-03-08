"use client";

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
import { districtStats, fieldOfficerList } from "@/lib/mock-data";
import {
  Users,
  Banknote,
  ClipboardList,
  ShieldAlert,
  MessageSquare,
  Plus,
  Eye,
  Search,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import {
  ComposedChart,
  BarChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  LineChart as ReLineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ---------- local chart data ---------- */

const sparklineData = {
  families: [
    { v: 220 },
    { v: 228 },
    { v: 232 },
    { v: 237 },
    { v: 240 },
    { v: 243 },
    { v: 245 },
  ],
  disbursed: [
    { v: 4.1 },
    { v: 4.3 },
    { v: 4.5 },
    { v: 4.4 },
    { v: 4.6 },
    { v: 4.7 },
    { v: 4.8 },
  ],
  surveys: [
    { v: 410 },
    { v: 380 },
    { v: 395 },
    { v: 360 },
    { v: 355 },
    { v: 348 },
    { v: 342 },
  ],
  fraud: [
    { v: 18 },
    { v: 22 },
    { v: 25 },
    { v: 20 },
    { v: 24 },
    { v: 26 },
    { v: 28 },
  ],
  grievances: [
    { v: 180 },
    { v: 170 },
    { v: 165 },
    { v: 160 },
    { v: 155 },
    { v: 158 },
    { v: 156 },
  ],
};

const monthlyRegApproval = [
  { month: "Oct", registrations: 4200, approvals: 3800 },
  { month: "Nov", registrations: 4500, approvals: 4100 },
  { month: "Dec", registrations: 3900, approvals: 3600 },
  { month: "Jan", registrations: 4800, approvals: 4400 },
  { month: "Feb", registrations: 5100, approvals: 4600 },
  { month: "Mar", registrations: 4700, approvals: 4200 },
];

const beneficiaryStatus = [
  { name: "Active", value: 195000, color: "#006a4e" },
  { name: "Pending", value: 28000, color: "#c8a951" },
  { name: "Suspended", value: 12000, color: "#f42a41" },
  { name: "Graduated", value: 10000, color: "#3b82f6" },
];

const upazilaDisbursement = [
  { name: "Dhanmondi", amount: 820 },
  { name: "Mirpur", amount: 750 },
  { name: "Uttara", amount: 690 },
  { name: "Gulshan", amount: 640 },
  { name: "Mohammadpur", amount: 580 },
  { name: "Banani", amount: 520 },
  { name: "Tejgaon", amount: 470 },
  { name: "Badda", amount: 430 },
];

const performanceMetrics = [
  { metric: "Survey Completion", value: 85 },
  { metric: "Disbursement Rate", value: 92 },
  { metric: "Fraud Detection", value: 78 },
  { metric: "Grievance Resolution", value: 70 },
  { metric: "Field Coverage", value: 88 },
];

/* ---------- mini sparkline component ---------- */

function MiniSparkline({
  data,
  color,
}: {
  data: Array<{ v: number }>;
  color: string;
}) {
  return (
    <div className="h-8 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={data}>
          <Line
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
          />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------- custom tooltips ---------- */

function RegApprovalTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border bg-white px-4 py-3" style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}>
      <p className="text-sm font-semibold text-[#1e3a5f] mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-sm text-gray-600">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full mr-2"
            style={{ backgroundColor: entry.color }}
          />
          {entry.dataKey === "registrations" ? "Registrations" : "Approvals"}:{" "}
          <span className="font-bold">{entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
}

function UpazilaTooltip({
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
    <div className="rounded-2xl border bg-white px-4 py-3" style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}>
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

/* ---------- quality score bar color ---------- */

function getQualityColor(score: number) {
  if (score >= 90) return "bg-[#006a4e]";
  if (score >= 80) return "bg-[#3b82f6]";
  if (score >= 70) return "bg-[#c8a951]";
  return "bg-[#f42a41]";
}

/* ========== PAGE COMPONENT ========== */

export default function DistrictDashboardPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");

  const stats = [
    {
      title: t("totalBeneficiaries"),
      value: districtStats.families.toLocaleString("en-IN"),
      icon: Users,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      sparkData: sparklineData.families,
      sparkColor: "#1e3a5f",
      trend: "+2.1%",
      trendUp: true,
    },
    {
      title: t("disbursementStatus", "Total Disbursed"),
      value: `\u09F3${(districtStats.disbursed / 1000000000).toFixed(1)}B`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      sparkData: sparklineData.disbursed,
      sparkColor: "#006a4e",
      trend: "+4.3%",
      trendUp: true,
    },
    {
      title: t("pendingSurveys"),
      value: districtStats.pendingSurveys.toString(),
      icon: ClipboardList,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      sparkData: sparklineData.surveys,
      sparkColor: "#b8941f",
      trend: "-16.5%",
      trendUp: false,
    },
    {
      title: t("fraudCases", "Fraud Alerts"),
      value: districtStats.fraudAlerts.toString(),
      icon: ShieldAlert,
      color: "#dc2626",
      lightBg: "bg-red-500/8",
      sparkData: sparklineData.fraud,
      sparkColor: "#dc2626",
      trend: "+7.7%",
      trendUp: true,
    },
    {
      title: t("pendingGrievances", "Active Grievances"),
      value: districtStats.activeGrievances.toString(),
      icon: MessageSquare,
      color: "#7c3aed",
      lightBg: "bg-[#8b5cf6]/8",
      sparkData: sparklineData.grievances,
      sparkColor: "#7c3aed",
      trend: "-2.5%",
      trendUp: false,
    },
  ];

  const topOfficers = [...fieldOfficerList]
    .sort((a, b) => b.qualityScore - a.qualityScore)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header - Gradient Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] to-[#006a4e] p-8 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-white/70 mt-1">{t("subtitle")}</p>
        </div>
      </div>

      {/* ───── Row 1: Stat Cards with Sparklines ───── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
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

              <CardContent className="p-4 pt-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-4 w-4" style={{ color: stat.color }} />
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      stat.trendUp
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {stat.trend}
                  </div>
                </div>
                <p className="text-xs font-medium text-gray-500 mb-0.5">
                  {stat.title}
                </p>
                <div className="flex items-end justify-between">
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  <MiniSparkline
                    data={stat.sparkData}
                    color={stat.sparkColor}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ───── Row 2: Registrations/Approvals + Beneficiary Status ───── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Registrations & Approvals */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-[#1e3a5f]">
              Registrations & Approvals
            </CardTitle>
            <CardDescription>
              Monthly new registrations (bars) vs approvals (line)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={monthlyRegApproval}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="regBarGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#1e3a5f"
                        stopOpacity={0.9}
                      />
                      <stop
                        offset="100%"
                        stopColor="#1e3a5f"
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
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<RegApprovalTooltip />} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconType="circle"
                    wrapperStyle={{ fontSize: 12 }}
                  />
                  <Bar
                    dataKey="registrations"
                    name="Registrations"
                    fill="url(#regBarGradient)"
                    radius={[6, 6, 0, 0]}
                    barSize={28}
                  />
                  <Line
                    type="monotone"
                    dataKey="approvals"
                    name="Approvals"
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

        {/* Beneficiary Status Distribution */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-[#1e3a5f]">
              Beneficiary Status
            </CardTitle>
            <CardDescription>
              Current distribution by enrollment status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={beneficiaryStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {beneficiaryStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [
                      Number(value).toLocaleString("en-IN"),
                      name,
                    ]}
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              {beneficiaryStatus.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs text-gray-600 truncate">
                    {entry.name}{" "}
                    <span className="font-semibold">
                      {(entry.value / 1000).toFixed(0)}K
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ───── Row 3: Upazila Disbursement + Radar Performance ───── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upazila-wise Disbursement */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-[#1e3a5f]">
              Upazila-wise Disbursement
            </CardTitle>
            <CardDescription>
              Top 8 upazilas by disbursement amount
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={upazilaDisbursement}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="upazilaBarGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#006a4e"
                        stopOpacity={0.9}
                      />
                      <stop
                        offset="100%"
                        stopColor="#006a4e"
                        stopOpacity={0.4}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                    angle={-35}
                    textAnchor="end"
                    height={50}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}M`}
                  />
                  <Tooltip content={<UpazilaTooltip />} />
                  <Bar
                    dataKey="amount"
                    fill="url(#upazilaBarGradient)"
                    radius={[6, 6, 0, 0]}
                    barSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* District Performance Radar */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-[#1e3a5f]">
              District Performance
            </CardTitle>
            <CardDescription>
              Key performance metrics across 5 dimensions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="70%"
                  data={performanceMetrics}
                >
                  <PolarGrid
                    stroke="#e5e7eb"
                    gridType="polygon"
                  />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fontSize: 10, fill: "#374151" }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fontSize: 9, fill: "#9ca3af" }}
                    tickCount={5}
                  />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="#1e3a5f"
                    fill="#1e3a5f"
                    fillOpacity={0.2}
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#1e3a5f" }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                    formatter={(value) => [`${value}/100`, "Score"]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ───── Row 4: Quick Actions + Field Officer Performance ───── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-[#1e3a5f]">
              {tc("actions", "Quick Actions")}
            </CardTitle>
            <CardDescription>
              Frequently used operations for this district
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  href: "/district/surveys",
                  icon: Plus,
                  iconColor: "text-[#006a4e]",
                  iconBg: "bg-green-50",
                  title: t("recentSurveys", "New Survey"),
                  desc: `${districtStats.pendingSurveys} pending reviews`,
                },
                {
                  href: "/district/beneficiaries",
                  icon: Eye,
                  iconColor: "text-[#1e3a5f]",
                  iconBg: "bg-blue-50",
                  title: t("overview", "View Beneficiaries"),
                  desc: "Review pending applications",
                },
                {
                  href: "/district/fraud",
                  icon: Search,
                  iconColor: "text-[#f42a41]",
                  iconBg: "bg-red-50",
                  title: t("fraudCases", "Check Fraud"),
                  desc: `${districtStats.fraudAlerts} alerts to review`,
                },
                {
                  href: "/district/grievances",
                  icon: MessageSquare,
                  iconColor: "text-[#8b5cf6]",
                  iconBg: "bg-purple-50",
                  title: t("recentGrievances", "Grievances"),
                  desc: `${districtStats.activeGrievances} active tickets`,
                },
              ].map((action) => (
                <Link key={action.href} href={action.href}>
                  <div
                    className={`
                      group flex items-start gap-3 p-4 rounded-2xl border border-gray-100
                      bg-white hover:bg-gray-50/80 hover:border-gray-200
                      hover:shadow-lg transition-all duration-300 cursor-pointer
                    `}
                  >
                    <div
                      className={`p-2.5 rounded-2xl ${action.iconBg} shrink-0`}
                    >
                      <action.icon
                        className={`h-5 w-5 ${action.iconColor}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm text-gray-800">
                          {action.title}
                        </p>
                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {action.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Field Officer Performance */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <div>
              <CardTitle className="text-[#1e3a5f]">
                Field Officer Performance
              </CardTitle>
              <CardDescription>
                Top 5 officers by quality score
              </CardDescription>
            </div>
            <Link href="/district/field-officers">
              <Button variant="outline" size="sm" className="gap-1 text-xs rounded-full">
                View All <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topOfficers.map((officer, idx) => (
                <div
                  key={officer.id}
                  className="flex items-center gap-4 group hover:bg-[#1e3a5f]/5 rounded-xl p-2 -mx-2 transition-colors duration-200"
                >
                  {/* Rank */}
                  <div
                    className={`
                      w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0
                      ${idx === 0 ? "bg-[#c8a951] text-white" : idx === 1 ? "bg-gray-300 text-gray-700" : idx === 2 ? "bg-amber-700 text-white" : "bg-gray-100 text-gray-500"}
                    `}
                  >
                    {idx + 1}
                  </div>

                  {/* Name and area */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {officer.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {officer.areas}
                    </p>
                  </div>

                  {/* Score bar */}
                  <div className="w-24 shrink-0">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-500">Quality</span>
                      <span className="font-bold text-gray-700">
                        {officer.qualityScore}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${getQualityColor(officer.qualityScore)}`}
                        style={{ width: `${officer.qualityScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Registrations badge */}
                  <Badge className="bg-blue-50 text-[#1e3a5f] shrink-0 rounded-full">
                    {officer.registrations} reg
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
