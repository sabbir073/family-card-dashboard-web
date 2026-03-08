"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { reportTemplates } from "@/lib/mock-data";
import {
  Users, Banknote, FolderKanban, MapPin, FileText, Download,
  Shield, Globe, Eye, TrendingUp, BarChart3, CheckCircle,
  ExternalLink, ArrowUpRight,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import Link from "next/link";
import { useState, useEffect } from "react";

/* ── Chart data ── */
const disbursementByDivision = [
  { division: "Dhaka", amount: 12.4 },
  { division: "Chattogram", amount: 8.7 },
  { division: "Rajshahi", amount: 6.2 },
  { division: "Khulna", amount: 5.1 },
  { division: "Barishal", amount: 3.8 },
  { division: "Sylhet", amount: 3.5 },
  { division: "Rangpur", amount: 4.1 },
  { division: "Mymensingh", amount: 2.8 },
];

const monthlyTrend = [
  { month: "Jul", disbursed: 3200, verified: 3100 },
  { month: "Aug", disbursed: 3400, verified: 3250 },
  { month: "Sep", disbursed: 3100, verified: 3050 },
  { month: "Oct", disbursed: 3800, verified: 3700 },
  { month: "Nov", disbursed: 4100, verified: 3950 },
  { month: "Dec", disbursed: 3900, verified: 3820 },
  { month: "Jan", disbursed: 4200, verified: 4100 },
  { month: "Feb", disbursed: 4500, verified: 4380 },
  { month: "Mar", disbursed: 4800, verified: 4700 },
];

const programAllocation = [
  { name: "Family Card", value: 35, color: "#1e3a5f" },
  { name: "Old Age Allowance", value: 25, color: "#006a4e" },
  { name: "Widow Allowance", value: 15, color: "#c8a951" },
  { name: "Disability", value: 12, color: "#3b82f6" },
  { name: "Maternity", value: 8, color: "#8b5cf6" },
  { name: "Others", value: 5, color: "#ec4899" },
];

const verificationStats = [
  { label: "Blockchain Verified", value: "98.7%", icon: Shield, color: "#006a4e" },
  { label: "Audit Completed", value: "94.2%", icon: CheckCircle, color: "#3b82f6" },
  { label: "Public Reports", value: "156", icon: FileText, color: "#8b5cf6" },
  { label: "Active Monitors", value: "2,340", icon: Eye, color: "#c8a951" },
];

/* ── Animated number ── */
function useAnimatedNumber(target: number, duration = 1000) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCurrent(target); clearInterval(timer); }
      else setCurrent(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return current;
}

export default function TransparencyPortalPage() {
  const t = useTranslation("transparency");
  const tc = useTranslation("common");

  const totalBeneficiaries = useAnimatedNumber(20000000);
  const totalDisbursed = useAnimatedNumber(452);
  const totalPrograms = useAnimatedNumber(15, 600);
  const totalDistricts = useAnimatedNumber(64, 600);

  const statCards = [
    {
      title: t("totalBeneficiaries"),
      value: totalBeneficiaries.toLocaleString("en-IN"),
      icon: Users,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
    },
    {
      title: t("totalDisbursed"),
      value: `৳${(totalDisbursed / 10).toFixed(1)}B`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
    },
    {
      title: "Active Programs",
      value: totalPrograms.toString(),
      icon: FolderKanban,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
    },
    {
      title: "Districts Covered",
      value: totalDistricts.toString(),
      icon: MapPin,
      color: "#7c3aed",
      lightBg: "bg-[#7c3aed]/8",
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
              <Globe className="h-5 w-5" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
              Public Portal
            </Badge>
          </div>
          <h1 className="text-3xl font-bold">{t("title")}</h1>
          <p className="text-white/70 mt-1 max-w-xl">{t("subtitle")}</p>
        </div>
      </div>

      {/* Row 1: Animated Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }} />
              <CardContent className="p-6 pt-7">
                <div className="flex items-start justify-between mb-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold tracking-tight mt-1 text-gray-900">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Row 2: Verification Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {verificationStats.map((stat) => {
          const VIcon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default"
            >
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl" style={{ backgroundColor: stat.color }} />
              <CardContent className="p-6 pt-7">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <VIcon className="h-5 w-5" style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm font-medium text-gray-500 mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Row 3: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
              <TrendingUp className="h-5 w-5 text-[#006a4e]" />
              Monthly Disbursement & Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="tpDisbursed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#006a4e" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#006a4e" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="tpVerified" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Area type="monotone" dataKey="disbursed" name="Disbursed (Cr)" stroke="#006a4e" strokeWidth={2.5} fill="url(#tpDisbursed)" dot={{ fill: "#006a4e", r: 3 }} activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }} />
                  <Area type="monotone" dataKey="verified" name="Verified (Cr)" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" fill="url(#tpVerified)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-[#1e3a5f] text-base">Program-wise Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={programAllocation} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value" stroke="none">
                    {programAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                    formatter={(value) => [`${value}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
              {programAllocation.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                  <span className="text-xs text-gray-600 truncate">{entry.name}</span>
                  <span className="text-xs font-bold ml-auto">{entry.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Division-wise Bar Chart */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <BarChart3 className="h-5 w-5" />
            Division-wise Disbursement (Billion BDT)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={disbursementByDivision} barGap={6}>
                <defs>
                  <linearGradient id="tpBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e3a5f" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.7} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="division" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} unit="B" />
                <Tooltip
                  contentStyle={{ borderRadius: "16px", border: "none", boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
                  formatter={(value) => [`৳${value}B`, "Disbursed"]}
                />
                <Bar dataKey="amount" name="Disbursed" fill="url(#tpBarGrad)" radius={[8, 8, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 5: Quick Access Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link href="/transparency/programs" className="group">
          <Card className="h-full rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-400">
            <div className="h-1.5 bg-gradient-to-r from-[#1e3a5f] to-[#3b82f6]" />
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1e3a5f]/10 group-hover:bg-[#1e3a5f]/20 group-hover:scale-110 transition-all duration-300">
                <FolderKanban className="h-7 w-7 text-[#1e3a5f]" />
              </div>
              <p className="font-semibold text-gray-900 mt-4">{t("programList", "Programs")}</p>
              <p className="text-sm text-gray-500 mt-1">View all social protection programs</p>
              <div className="flex items-center justify-center gap-1 mt-3 text-sm font-medium text-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Explore <ArrowUpRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/transparency/blockchain" className="group">
          <Card className="h-full rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-400">
            <div className="h-1.5 bg-gradient-to-r from-[#006a4e] to-[#14b8a6]" />
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#006a4e]/10 group-hover:bg-[#006a4e]/20 group-hover:scale-110 transition-all duration-300">
                <Shield className="h-7 w-7 text-[#006a4e]" />
              </div>
              <p className="font-semibold text-gray-900 mt-4">{t("blockchainVerification")}</p>
              <p className="text-sm text-gray-500 mt-1">Verify disbursement records</p>
              <div className="flex items-center justify-center gap-1 mt-3 text-sm font-medium text-[#006a4e] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Verify <ArrowUpRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/transparency/districts/dhaka" className="group">
          <Card className="h-full rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-400">
            <div className="h-1.5 bg-gradient-to-r from-[#c8a951] to-[#f59e0b]" />
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c8a951]/10 group-hover:bg-[#c8a951]/20 group-hover:scale-110 transition-all duration-300">
                <MapPin className="h-7 w-7 text-[#c8a951]" />
              </div>
              <p className="font-semibold text-gray-900 mt-4">District Data</p>
              <p className="text-sm text-gray-500 mt-1">Browse district-level statistics</p>
              <div className="flex items-center justify-center gap-1 mt-3 text-sm font-medium text-[#c8a951] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Browse <ArrowUpRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Row 6: Recent Reports */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
              <FileText className="h-5 w-5" />
              Recent Public Reports
            </CardTitle>
            <Button variant="outline" size="sm" className="rounded-xl gap-1">
              View All <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reportTemplates.slice(0, 4).map((report) => (
              <div
                key={report.id}
                className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md hover:border-gray-200 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e3a5f]/10 group-hover:bg-[#1e3a5f]/15 transition-colors">
                    <FileText className="h-5 w-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{report.title}</p>
                    <p className="text-xs text-gray-500">Generated: {report.lastGenerated}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-xl text-[#006a4e] hover:text-[#006a4e] hover:bg-[#006a4e]/10">
                  <Download className="h-4 w-4 mr-1" />
                  {tc("download")}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
