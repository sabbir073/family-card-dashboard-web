"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { recentFraudAlerts, fraudAlerts } from "@/lib/mock-data";
import {
  ShieldAlert,
  AlertOctagon,
  Search as SearchIcon,
  CheckCircle2,
  Eye,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadialBarChart,
  RadialBar,
} from "recharts";

// Monthly fraud trends data
const monthlyFraudTrends = [
  { month: "Apr'25", detected: 45, resolved: 38, rate: 84 },
  { month: "May'25", detected: 52, resolved: 44, rate: 85 },
  { month: "Jun'25", detected: 38, resolved: 35, rate: 92 },
  { month: "Jul'25", detected: 61, resolved: 50, rate: 82 },
  { month: "Aug'25", detected: 55, resolved: 48, rate: 87 },
  { month: "Sep'25", detected: 47, resolved: 42, rate: 89 },
  { month: "Oct'25", detected: 63, resolved: 55, rate: 87 },
  { month: "Nov'25", detected: 58, resolved: 52, rate: 90 },
  { month: "Dec'25", detected: 42, resolved: 39, rate: 93 },
  { month: "Jan'26", detected: 71, resolved: 60, rate: 85 },
  { month: "Feb'26", detected: 65, resolved: 58, rate: 89 },
  { month: "Mar'26", detected: 48, resolved: 35, rate: 73 },
];

// Severity distribution
const severityDistribution = [
  { name: "Critical", value: 3, color: "#f42a41" },
  { name: "High", value: 5, color: "#f59e0b" },
  { name: "Medium", value: 4, color: "#3b82f6" },
  { name: "Low", value: 2, color: "#14b8a6" },
];

// Fraud by type
const fraudByType = [
  { type: "Duplicate NID", count: 42, color: "#f42a41" },
  { type: "Ghost Beneficiary", count: 28, color: "#ec4899" },
  { type: "Income Mismatch", count: 35, color: "#f59e0b" },
  { type: "Biometric Mismatch", count: 18, color: "#8b5cf6" },
  { type: "Cross-Program Dup.", count: 22, color: "#3b82f6" },
  { type: "Officer Collusion", count: 8, color: "#1e3a5f" },
  { type: "Fake Documents", count: 15, color: "#14b8a6" },
];

// Detection metrics for radar-like display (using radial bar since Radar not available)
const detectionMetrics = [
  { name: "AI Accuracy", value: 94, fill: "#3b82f6" },
  { name: "Response Time", value: 87, fill: "#8b5cf6" },
  { name: "Resolution Rate", value: 89, fill: "#006a4e" },
  { name: "False Positive", value: 12, fill: "#f42a41" },
  { name: "Coverage", value: 96, fill: "#14b8a6" },
];

const severityStyles: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-orange-100 text-orange-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const statusStyles: Record<string, string> = {
  Open: "bg-red-50 text-red-700",
  Investigating: "bg-blue-50 text-blue-700",
  Resolved: "bg-green-50 text-green-700",
};

const severityDotColor: Record<string, string> = {
  Critical: "bg-red-500",
  High: "bg-orange-500",
  Medium: "bg-yellow-500",
  Low: "bg-blue-500",
};

export default function FraudDashboardPage() {
  const t = useTranslation("common");
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0]);

  const totalAlerts = recentFraudAlerts.length;
  const criticalCount = recentFraudAlerts.filter((a) => a.severity === "Critical").length;
  const investigatingCount = recentFraudAlerts.filter((a) => a.status === "Investigating").length;
  const resolvedCount = recentFraudAlerts.filter((a) => a.status === "Resolved").length;

  const targets = [totalAlerts, criticalCount, investigatingCount, resolvedCount];

  useEffect(() => {
    const duration = 1000;
    const steps = 40;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setAnimatedValues(targets.map((v) => Math.round(v * eased)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  const statCards = [
    {
      title: "Total Alerts",
      value: animatedValues[0].toString(),
      icon: ShieldAlert,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      trend: "+15.2%",
      trendUp: true,
    },
    {
      title: "Critical",
      value: animatedValues[1].toString(),
      icon: AlertOctagon,
      color: "#dc2626",
      lightBg: "bg-red-500/8",
      trend: "+2",
      trendUp: true,
    },
    {
      title: "Under Investigation",
      value: animatedValues[2].toString(),
      icon: SearchIcon,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      trend: "-3",
      trendUp: false,
    },
    {
      title: "Resolved",
      value: animatedValues[3].toString(),
      icon: CheckCircle2,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      trend: "+5",
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <ShieldAlert className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Fraud Detection Dashboard</h1>
          <p className="text-white/70 mt-1">AI-powered fraud monitoring and alert management for Family Card 2.0</p>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${stat.trendUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
                        <TrendingUp className={`h-3 w-3 ${!stat.trendUp ? "rotate-180" : ""}`} />
                        {stat.trend}
                      </span>
                      <span className="text-xs text-gray-400">this month</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" style={{ color: stat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Composed Chart + Severity Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Monthly Fraud Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={monthlyFraudTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#6b7280" }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#6b7280" }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="detected" fill="#f42a41" barSize={16} radius={[4, 4, 0, 0]} name="Detected" opacity={0.8} />
                <Bar yAxisId="left" dataKey="resolved" fill="#006a4e" barSize={16} radius={[4, 4, 0, 0]} name="Resolved" opacity={0.8} />
                <Line yAxisId="right" type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} name="Detection Rate %" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Severity Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={severityDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {severityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {severityDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Fraud by Type + Detection Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fraud by Type - Horizontal Bars */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Fraud by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={fraudByType} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis dataKey="type" type="category" width={130} tick={{ fontSize: 11, fill: "#374151" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Bar dataKey="count" barSize={22} radius={[0, 6, 6, 0]} name="Cases">
                  {fraudByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detection Metrics - Radial Bar */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Detection Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="20%"
                outerRadius="90%"
                data={detectionMetrics}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar
                  dataKey="value"
                  cornerRadius={8}
                  background={{ fill: "#f3f4f6" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                  formatter={(value) => [`${value}%`, ""]}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="space-y-3 mt-4">
              {detectionMetrics.map((metric) => (
                <div key={metric.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: metric.fill }} />
                    <span className="text-sm text-gray-600">{metric.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-100 rounded-full">
                      <div
                        className="h-2 rounded-full transition-all duration-700"
                        style={{ width: `${metric.value}%`, backgroundColor: metric.fill }}
                      />
                    </div>
                    <span className="text-sm font-bold w-10 text-right">{metric.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Recent Alerts Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-[#1e3a5f]">
            <span>Recent Fraud Alerts</span>
            <Button variant="outline" size="sm" className="rounded-xl">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentFraudAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start justify-between p-4 rounded-2xl border hover:bg-[#1e3a5f]/5 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  {/* Severity dot */}
                  <div className="mt-1.5">
                    <div className={`w-3 h-3 rounded-full ${severityDotColor[alert.severity]} ${alert.severity === "Critical" ? "animate-pulse" : ""}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-gray-900">{alert.type}</p>
                      <span className="text-xs text-gray-400">{alert.id}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {alert.district} - {alert.date}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 max-w-lg">
                      {alert.details}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge className={`rounded-full ${severityStyles[alert.severity]}`}>
                    {alert.severity}
                  </Badge>
                  <Badge className={`rounded-full ${statusStyles[alert.status] || "bg-gray-100"}`}>
                    {alert.status}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-blue-50 rounded-xl">
                    <Eye className="h-4 w-4 text-[#1e3a5f]" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t text-sm text-gray-500">
            <span>
              Total amount at risk:{" "}
              <strong className="text-red-600">
                {"\u09F3"}{fraudAlerts.reduce((s, a) => s + a.amount_involved, 0).toLocaleString()}
              </strong>
            </span>
            <span>
              Avg AI Confidence:{" "}
              <strong className="text-[#1e3a5f]">
                {(fraudAlerts.reduce((s, a) => s + a.ai_confidence, 0) / fraudAlerts.length).toFixed(1)}%
              </strong>
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
