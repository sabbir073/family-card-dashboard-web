"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { recentFraudAlerts } from "@/lib/mock-data";
import {
  ComposedChart,
  Bar,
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
} from "recharts";
import {
  FileText,
  ShieldAlert,
  CheckCircle,
  Clock,
  Download,
  Loader2,
  AlertTriangle,
  FileBarChart,
} from "lucide-react";

// ---------- inline data ----------
const monthlyFraud = [
  { month: "Oct", detected: 48, resolved: 35 },
  { month: "Nov", detected: 52, resolved: 42 },
  { month: "Dec", detected: 45, resolved: 40 },
  { month: "Jan", detected: 58, resolved: 45 },
  { month: "Feb", detected: 42, resolved: 38 },
  { month: "Mar", detected: 38, resolved: 28 },
];

const fraudTypes = [
  { name: "Duplicate NID", value: 32 },
  { name: "Ghost Beneficiary", value: 24 },
  { name: "Income Mismatch", value: 18 },
  { name: "Geo-fence Violation", value: 14 },
  { name: "Data Tampering", value: 8 },
  { name: "Other", value: 4 },
];

const recentReports = [
  { id: "FR-2026-001", title: "Monthly Fraud Summary - Feb 2026", date: "2026-02-28", type: "Monthly", status: "Ready" },
  { id: "FR-2026-002", title: "Dhaka Division Fraud Analysis", date: "2026-02-25", type: "Regional", status: "Ready" },
  { id: "FR-2026-003", title: "Quarterly Trend Report Q4 2025", date: "2025-12-31", type: "Quarterly", status: "Ready" },
  { id: "FR-2026-004", title: "Ghost Beneficiary Investigation", date: "2026-03-01", type: "Special", status: "Generating" },
  { id: "FR-2026-005", title: "NID Deduplication Results", date: "2026-02-20", type: "Analysis", status: "Ready" },
];

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#f42a41"];

export default function FraudReportsPage() {
  const t = useTranslation("common");
  const [buildingReport, setBuildingReport] = useState(false);
  const [sections, setSections] = useState({
    summary: true,
    details: true,
    charts: false,
    appendix: false,
  });

  const handleBuild = () => {
    setBuildingReport(true);
    setTimeout(() => setBuildingReport(false), 2500);
  };

  const totalDetected = monthlyFraud.reduce((a, b) => a + b.detected, 0);
  const totalResolved = monthlyFraud.reduce((a, b) => a + b.resolved, 0);

  const statCards = [
    {
      title: "Reports Generated",
      value: "156",
      icon: FileText,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      change: "+8 this month",
    },
    {
      title: "Cases Closed",
      value: totalResolved.toString(),
      icon: CheckCircle,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      change: `${Math.round((totalResolved / totalDetected) * 100)}% resolution`,
    },
    {
      title: "Avg Resolution Time",
      value: "4.2 days",
      icon: Clock,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      change: "-0.8 days",
    },
  ];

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
              <FileBarChart className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Fraud Reports</h1>
          <p className="text-white/70 mt-1">Generate and manage fraud analysis reports</p>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}88)` }} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">{card.value}</p>
                    <Badge variant="secondary" className="mt-2 rounded-full text-xs" style={{ backgroundColor: `${card.color}12`, color: card.color }}>
                      {card.change}
                    </Badge>
                  </div>
                  <div className={`p-3 rounded-2xl ${card.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" style={{ color: card.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ComposedChart - Detected vs Resolved */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              Monthly Fraud: Detected vs Resolved
            </CardTitle>
            <CardDescription>6-month comparison of fraud detection and resolution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={monthlyFraud} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                      padding: "12px 16px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="detected" fill="#f42a41" radius={[4, 4, 0, 0]} name="Detected" opacity={0.8} />
                  <Bar dataKey="resolved" fill="#14b8a6" radius={[4, 4, 0, 0]} name="Resolved" opacity={0.8} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* PieChart - Fraud Type Distribution */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Fraud Type Distribution
            </CardTitle>
            <CardDescription>Breakdown of fraud cases by type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={fraudTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }: { name?: string; value?: number }) => `${name ?? ""}: ${value ?? 0}%`}
                  >
                    {fraudTypes.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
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
      </div>

      {/* Row 3: Report Generation Form */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <FileBarChart className="h-5 w-5" />
            Generate Fraud Report
          </CardTitle>
          <CardDescription>Configure parameters for a custom fraud analysis report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Report Type</label>
              <select className="flex h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
                <option>Monthly Summary</option>
                <option>Quarterly Analysis</option>
                <option>Regional Breakdown</option>
                <option>Type-specific Investigation</option>
                <option>Trend Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">District</label>
              <select className="flex h-10 w-full rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
                <option>All Districts</option>
                <option>Dhaka</option>
                <option>Chittagong</option>
                <option>Rajshahi</option>
                <option>Sylhet</option>
                <option>Khulna</option>
                <option>Barisal</option>
                <option>Rangpur</option>
                <option>Mymensingh</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">From</label>
              <Input type="date" defaultValue="2026-01-01" className="rounded-xl border-gray-200 bg-gray-50/80" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">To</label>
              <Input type="date" defaultValue="2026-03-06" className="rounded-xl border-gray-200 bg-gray-50/80" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Include Sections</label>
            <div className="flex flex-wrap gap-4">
              {(["summary", "details", "charts", "appendix"] as const).map((sec) => (
                <label
                  key={sec}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    sections[sec]
                      ? "border-[#1e3a5f] bg-blue-50 text-[#1e3a5f] shadow-sm"
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={sections[sec]}
                    onChange={() => setSections((p) => ({ ...p, [sec]: !p[sec] }))}
                    className="sr-only"
                  />
                  <CheckCircle
                    className={`h-4 w-4 ${sections[sec] ? "text-[#1e3a5f]" : "text-gray-300"}`}
                  />
                  <span className="text-sm font-medium capitalize">{sec}</span>
                </label>
              ))}
            </div>
          </div>

          <Button
            onClick={handleBuild}
            disabled={buildingReport}
            className="rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#3b82f6] hover:from-[#3b82f6] hover:to-[#1e3a5f] px-8 h-11 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {buildingReport ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Generating Report...
              </>
            ) : (
              <>
                <FileBarChart className="h-5 w-5 mr-2" />
                Generate Report
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Row 4: Recent Reports Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">Recent Reports</CardTitle>
          <CardDescription>Previously generated fraud analysis reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead className="font-semibold text-[#1e3a5f]">Report ID</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Title</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Date</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Type</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f] text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReports.map((report) => (
                  <TableRow key={report.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    <TableCell className="font-mono text-sm text-gray-500">{report.id}</TableCell>
                    <TableCell className="font-medium text-gray-900">{report.title}</TableCell>
                    <TableCell className="text-gray-500">{report.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-[#1e3a5f] text-[#1e3a5f] rounded-full">
                        {report.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`rounded-full ${
                          report.status === "Ready"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant={report.status === "Ready" ? "default" : "secondary"}
                        disabled={report.status !== "Ready"}
                        className="rounded-xl"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
