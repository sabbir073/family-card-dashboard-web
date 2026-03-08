"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { reportTemplates } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  FileText,
  Calendar,
  Sliders,
  Download,
  Loader2,
  FileBarChart,
  Clock,
  CheckCircle,
} from "lucide-react";

// ---------- inline data ----------
const reportsPerMonth = [
  { month: "Oct", count: 142 },
  { month: "Nov", count: 168 },
  { month: "Dec", count: 195 },
  { month: "Jan", count: 210 },
  { month: "Feb", count: 187 },
  { month: "Mar", count: 234 },
];

export default function ReportsPage() {
  const t = useTranslation("common");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [buildingReport, setBuildingReport] = useState(false);
  const [sections, setSections] = useState({
    summary: true,
    details: true,
    charts: false,
    appendix: false,
  });

  const handleGenerate = (id: string) => {
    setLoadingId(id);
    setTimeout(() => setLoadingId(null), 2000);
  };

  const handleBuild = () => {
    setBuildingReport(true);
    setTimeout(() => setBuildingReport(false), 2500);
  };

  const statCards = [
    {
      title: "Reports Generated",
      value: "1,136",
      icon: FileBarChart,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      change: "+12%",
    },
    {
      title: "Scheduled Reports",
      value: "24",
      icon: Clock,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      change: "Active",
    },
    {
      title: "Custom Reports",
      value: "87",
      icon: Sliders,
      color: "#7c3aed",
      lightBg: "bg-[#7c3aed]/8",
      change: "+5 this week",
    },
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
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
          <h1 className="text-2xl font-bold">Reports Center</h1>
          <p className="text-white/70 mt-1">Generate, schedule, and manage all system reports</p>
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
                    <p className="text-sm font-medium text-gray-500">{card.title}</p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">{card.value}</p>
                    <Badge variant="secondary" className="mt-2 rounded-full text-xs" style={{ backgroundColor: `${card.color}12`, color: card.color }}>
                      {card.change}
                    </Badge>
                  </div>
                  <div className={`h-14 w-14 rounded-2xl ${card.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-7 w-7" style={{ color: card.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Reports Generated Per Month BarChart */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <FileBarChart className="h-5 w-5" />
            Reports Generated Per Month
          </CardTitle>
          <CardDescription>Last 6 months report generation trend</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportsPerMonth} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="reportBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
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
                <Bar dataKey="count" fill="url(#reportBarGrad)" radius={[8, 8, 0, 0]} name="Reports" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 3: Report Templates */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Report Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportTemplates.map((tpl) => (
            <Card
              key={tpl.id}
              className="rounded-2xl shadow-lg border-0 hover:shadow-2xl hover:scale-[1.01] hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base text-[#1e3a5f]">{tpl.title}</CardTitle>
                    <CardDescription className="mt-1">{tpl.description}</CardDescription>
                  </div>
                  <Badge
                    variant="outline"
                    className="ml-3 shrink-0 rounded-full border-[#1e3a5f] text-[#1e3a5f]"
                  >
                    {tpl.format}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Last: {tpl.lastGenerated}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => handleGenerate(tpl.id)}
                    disabled={loadingId === tpl.id}
                    className="rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] hover:from-[#2d5a8e] hover:to-[#1e3a5f]"
                  >
                    {loadingId === tpl.id ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-1" />
                        Generate
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Row 4: Custom Report Builder */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <Sliders className="h-5 w-5" />
            Custom Report Builder
          </CardTitle>
          <CardDescription>
            Configure and build a tailored report with specific parameters
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Report Type</label>
              <select className="flex h-10 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
                <option>Disbursement Report</option>
                <option>Performance Report</option>
                <option>Fraud Analysis</option>
                <option>Beneficiary Summary</option>
                <option>Impact Assessment</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">District</label>
              <select className="flex h-10 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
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
              <Input type="date" defaultValue="2026-01-01" className="rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">To</label>
              <Input type="date" defaultValue="2026-03-06" className="rounded-xl" />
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
            className="rounded-xl bg-gradient-to-r from-[#006a4e] to-[#14b8a6] hover:from-[#14b8a6] hover:to-[#006a4e] px-8 h-11 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {buildingReport ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Building Report...
              </>
            ) : (
              <>
                <FileBarChart className="h-5 w-5 mr-2" />
                Build Report
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
