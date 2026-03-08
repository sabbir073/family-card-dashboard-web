"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { socialPrograms, griScoreByDistrict } from "@/lib/mock-data";
import {
  ComposedChart,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  ShieldCheck,
  ClipboardCheck,
  AlertTriangle,
  Globe,
  BarChart3,
} from "lucide-react";

// ---------- inline data ----------
const multiMetricTrend = [
  { month: "Apr", disbursement: 3600, registrations: 4200, fraudRate: 3.8 },
  { month: "May", disbursement: 3800, registrations: 4500, fraudRate: 3.6 },
  { month: "Jun", disbursement: 4000, registrations: 4100, fraudRate: 3.5 },
  { month: "Jul", disbursement: 3900, registrations: 4800, fraudRate: 3.4 },
  { month: "Aug", disbursement: 4200, registrations: 5000, fraudRate: 3.3 },
  { month: "Sep", disbursement: 4100, registrations: 4600, fraudRate: 3.5 },
  { month: "Oct", disbursement: 4500, registrations: 5200, fraudRate: 3.2 },
  { month: "Nov", disbursement: 4300, registrations: 4900, fraudRate: 3.1 },
  { month: "Dec", disbursement: 4600, registrations: 5500, fraudRate: 3.0 },
  { month: "Jan", disbursement: 4800, registrations: 5100, fraudRate: 3.3 },
  { month: "Feb", disbursement: 4700, registrations: 5400, fraudRate: 3.1 },
  { month: "Mar", disbursement: 5000, registrations: 5800, fraudRate: 3.2 },
];

const radarData = [
  { metric: "Efficiency", score: 94, fullMark: 100 },
  { metric: "Coverage", score: 78, fullMark: 100 },
  { metric: "Quality", score: 86, fullMark: 100 },
  { metric: "Speed", score: 72, fullMark: 100 },
  { metric: "Accuracy", score: 91, fullMark: 100 },
  { metric: "Satisfaction", score: 83, fullMark: 100 },
];

const districtRanking = [
  { division: "Dhaka", score: 92 },
  { division: "Chittagong", score: 87 },
  { division: "Rajshahi", score: 82 },
  { division: "Barisal", score: 79 },
  { division: "Sylhet", score: 76 },
  { division: "Khulna", score: 74 },
  { division: "Mymensingh", score: 71 },
  { division: "Rangpur", score: 68 },
].sort((a, b) => b.score - a.score);

const metricsTrend = [
  { month: "Apr", coverage: 72, satisfaction: 76, efficiency: 88 },
  { month: "May", coverage: 73, satisfaction: 77, efficiency: 89 },
  { month: "Jun", coverage: 74, satisfaction: 78, efficiency: 90 },
  { month: "Jul", coverage: 74, satisfaction: 79, efficiency: 91 },
  { month: "Aug", coverage: 75, satisfaction: 80, efficiency: 91 },
  { month: "Sep", coverage: 76, satisfaction: 80, efficiency: 92 },
  { month: "Oct", coverage: 76, satisfaction: 81, efficiency: 93 },
  { month: "Nov", coverage: 77, satisfaction: 82, efficiency: 93 },
  { month: "Dec", coverage: 77, satisfaction: 83, efficiency: 94 },
  { month: "Jan", coverage: 78, satisfaction: 84, efficiency: 94 },
  { month: "Feb", coverage: 78, satisfaction: 85, efficiency: 95 },
  { month: "Mar", coverage: 79, satisfaction: 87, efficiency: 95 },
];

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#f42a41"];

const kpiCards = [
  { title: "Disbursement Efficiency", value: "94.8%", change: "+2.3%", up: true, icon: Activity, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8", sparkData: [88, 89, 91, 92, 93, 94, 94.8] },
  { title: "Fraud Rate", value: "3.2%", change: "-0.5%", up: false, good: true, icon: ShieldCheck, color: "#006a4e", lightBg: "bg-[#006a4e]/8", sparkData: [4.2, 4.0, 3.8, 3.6, 3.4, 3.3, 3.2] },
  { title: "Survey Completion", value: "87.5%", change: "+4.1%", up: true, icon: ClipboardCheck, color: "#7c3aed", lightBg: "bg-[#7c3aed]/8", sparkData: [78, 80, 82, 84, 85, 86, 87.5] },
  { title: "Grievance Resolution", value: "72.3%", change: "+8.2%", up: true, icon: AlertTriangle, color: "#b8941f", lightBg: "bg-[#c8a951]/10", sparkData: [55, 58, 62, 65, 68, 70, 72.3] },
  { title: "Coverage", value: "78.6%", change: "+1.8%", up: true, icon: Globe, color: "#dc2626", lightBg: "bg-red-500/8", sparkData: [72, 73, 74, 75, 76, 77, 78.6] },
];

// Tiny inline sparkline component
function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 32;
  const w = 80;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className="mt-2">
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

export default function AnalyticsPage() {
  const t = useTranslation("common");
  const budgetData = socialPrograms.slice(0, 6).map((p) => ({
    name: p.name,
    value: p.disbursed / 1000000000,
  }));

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <BarChart3 className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
          <p className="text-white/70 mt-1">Comprehensive system performance metrics and insights</p>
        </div>
      </div>

      {/* Row 1: 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${kpi.color}, ${kpi.color}88)` }} />
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <div className={`p-2 rounded-2xl ${kpi.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-4 w-4" style={{ color: kpi.color }} />
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-semibold ${kpi.up ? "text-emerald-600" : "text-red-500"}`}>
                    {kpi.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {kpi.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{kpi.title}</p>
                <MiniSparkline data={kpi.sparkData} color={kpi.color} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Full-width ComposedChart */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Multi-Metric Trend Analysis
          </CardTitle>
          <CardDescription>12-month composite view of disbursement, registrations, and fraud rate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={multiMetricTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaDisb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 6]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    padding: "12px 16px",
                  }}
                />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="disbursement" fill="url(#areaDisb)" stroke="#3b82f6" strokeWidth={2} name="Disbursement (Cr)" />
                <Bar yAxisId="left" dataKey="registrations" fill="#8b5cf6" radius={[4, 4, 0, 0]} opacity={0.7} name="Registrations" />
                <Line yAxisId="right" type="monotone" dataKey="fraudRate" stroke="#f42a41" strokeWidth={3} dot={{ r: 4, fill: "#f42a41" }} name="Fraud Rate %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 3: Radar + Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RadarChart */}
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Performance Radar</CardTitle>
            <CardDescription>Comparison across 6 key performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#9ca3af", fontSize: 10 }} />
                  <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* PieChart */}
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Budget Allocation by Program</CardTitle>
            <CardDescription>Top 6 programs by disbursement (in billion BDT)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={budgetData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }: { name?: string; value?: number }) => `${(name ?? "").split(" ")[0]}: ${(value ?? 0).toFixed(1)}B`}
                  >
                    {budgetData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${Number(val).toFixed(2)}B BDT`, "Amount"]}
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
      </div>

      {/* Row 4: Horizontal Bar + Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal BarChart - District Rankings */}
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Division Performance Ranking</CardTitle>
            <CardDescription>8 divisions sorted by composite performance score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtRanking} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
                  <defs>
                    <linearGradient id="divBarGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1e3a5f" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis type="category" dataKey="division" tick={{ fill: "#6b7280", fontSize: 12 }} width={80} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Bar dataKey="score" fill="url(#divBarGrad)" radius={[0, 8, 8, 0]} name="Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AreaChart - Metrics Trend */}
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Key Metrics Over Time</CardTitle>
            <CardDescription>12-month trend of coverage, satisfaction, and efficiency</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metricsTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradCoverage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradSatisfaction" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradEfficiency" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="coverage" stroke="#3b82f6" fill="url(#gradCoverage)" strokeWidth={2} name="Coverage %" />
                  <Area type="monotone" dataKey="satisfaction" stroke="#8b5cf6" fill="url(#gradSatisfaction)" strokeWidth={2} name="Satisfaction %" />
                  <Area type="monotone" dataKey="efficiency" stroke="#14b8a6" fill="url(#gradEfficiency)" strokeWidth={2} name="Efficiency %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 5: District Comparison Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">District Comparison</CardTitle>
          <CardDescription>GRI score rankings with performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead className="w-16">Rank</TableHead>
                <TableHead>District</TableHead>
                <TableHead>GRI Score</TableHead>
                <TableHead className="w-[300px]">Performance</TableHead>
                <TableHead>Rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...griScoreByDistrict].sort((a, b) => b.score - a.score).map((d, i) => (
                <TableRow key={d.district} className="hover:bg-[#1e3a5f]/5 transition-colors">
                  <TableCell>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      i < 3 ? "bg-gradient-to-br from-[#c8a951] to-[#f59e0b] text-white" : "bg-gray-100 text-gray-600"
                    }`}>
                      {i + 1}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-gray-900">{d.district}</TableCell>
                  <TableCell>
                    <span className="text-lg font-bold text-[#1e3a5f]">{d.score}</span>
                    <span className="text-gray-400 text-sm">/100</span>
                  </TableCell>
                  <TableCell>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${d.score}%`,
                          background: d.score >= 70
                            ? "linear-gradient(90deg, #006a4e, #14b8a6)"
                            : d.score >= 50
                              ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                              : "linear-gradient(90deg, #f42a41, #f87171)",
                        }}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`rounded-full ${
                        d.score >= 70
                          ? "bg-green-100 text-green-800"
                          : d.score >= 50
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {d.score >= 70 ? "Excellent" : d.score >= 50 ? "Average" : "Needs Improvement"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
