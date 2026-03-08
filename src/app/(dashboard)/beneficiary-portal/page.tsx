"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { beneficiaryPortal } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts";
import {
  User,
  CreditCard,
  Banknote,
  Calendar,
  CheckCircle,
  ChevronRight,
  Shield,
  FileText,
  AlertCircle,
  Heart,
  QrCode,
} from "lucide-react";

// ---------- inline data ----------
const monthlyPayments = [
  { month: "Oct", amount: 2000 },
  { month: "Nov", amount: 2000 },
  { month: "Dec", amount: 2000 },
  { month: "Jan", amount: 2000 },
  { month: "Feb", amount: 2000 },
  { month: "Mar", amount: 0 },
];

const fvsBreakdown = [
  { name: "Income", value: 90, fill: "#3b82f6" },
  { name: "Education", value: 80, fill: "#8b5cf6" },
  { name: "Health", value: 65, fill: "#ec4899" },
  { name: "Housing", value: 55, fill: "#14b8a6" },
];

const quickActions = [
  {
    title: "View Payments",
    description: "Check your complete payment history and upcoming disbursements",
    icon: Banknote,
    color: "from-[#006a4e] to-[#14b8a6]",
  },
  {
    title: "Family Score",
    description: "View your Family Vulnerability Score and progress indicators",
    icon: Heart,
    color: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    title: "TCB Schedule",
    description: "See upcoming TCB distribution dates, locations, and available items",
    icon: Calendar,
    color: "from-[#f59e0b] to-[#fbbf24]",
  },
  {
    title: "File Grievance",
    description: "Submit a complaint or request regarding your benefits and services",
    icon: AlertCircle,
    color: "from-[#f42a41] to-[#f87171]",
  },
];

export default function BeneficiaryPortalPage() {
  const t = useTranslation("beneficiary");
  const { lastPayment, nextPayment, fvsScore, fpsScore } = beneficiaryPortal;

  return (
    <div className="space-y-8 p-6">
      {/* Row 1: Welcome Banner */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <div
          className="p-8 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1e3a5f 0%, #006a4e 50%, #14b8a6 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute top-1/2 -right-8 w-40 h-40 rounded-full bg-white/5" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute top-4 left-1/3 w-24 h-24 rounded-full bg-white/5" />

          <div className="flex items-center gap-6 relative">
            <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-xl border-2 border-white/30">
              <User className="h-10 w-10 text-white" />
            </div>
            <div className="text-white">
              <p className="text-sm opacity-80">Welcome back</p>
              <h1 className="text-3xl font-bold">Mohammad Ali</h1>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 opacity-80" />
                  <span className="text-sm opacity-90">FC-2026-DH-001234</span>
                </div>
                <Badge className="rounded-full bg-white/20 text-white border-white/30">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
              <p className="text-white/70 text-xs">FVS Score</p>
              <p className="text-white text-2xl font-bold">{fvsScore}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
              <p className="text-white/70 text-xs">FPS Score</p>
              <p className="text-white text-2xl font-bold">{fpsScore}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
              <p className="text-white/70 text-xs">Family Members</p>
              <p className="text-white text-2xl font-bold">5</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
              <p className="text-white/70 text-xs">Program</p>
              <p className="text-white text-2xl font-bold">Family Card</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Row 2: Payment Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #006a4e, #006a4e88)" }} />
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Last Payment</p>
                <p className="text-2xl font-bold mt-1 text-gray-900">
                  {"\u09F3"}{lastPayment.amount.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400 mt-1">{lastPayment.date}</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#006a4e]/8 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="h-5 w-5 text-[#006a4e]" />
              </div>
            </div>
          </div>
        </div>

        <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #3b82f6, #3b82f688)" }} />
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Next Payment</p>
                <p className="text-2xl font-bold mt-1 text-gray-900">
                  {"\u09F3"}{nextPayment.amount.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400 mt-1">{nextPayment.date}</p>
              </div>
              <div className="p-3 rounded-2xl bg-blue-500/8 group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #b8941f, #b8941f88)" }} />
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Received</p>
                <p className="text-2xl font-bold mt-1 text-gray-900">{"\u09F3"}15,500</p>
                <p className="text-xs text-gray-400 mt-1">Since Aug 2025</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#c8a951]/10 group-hover:scale-110 transition-transform duration-300">
                <Banknote className="h-5 w-5 text-[#b8941f]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Payments BarChart */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Monthly Payments Received</CardTitle>
            <CardDescription>Last 6 months payment history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPayments} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="payGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#006a4e" stopOpacity={1} />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    formatter={(val) => [`${"\u09F3"}${Number(val).toLocaleString()}`, "Amount"]}
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Bar dataKey="amount" fill="url(#payGrad)" radius={[8, 8, 0, 0]} name="Payment" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* RadialBarChart - FVS Breakdown */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Family Vulnerability Score Breakdown</CardTitle>
            <CardDescription>Score breakdown across key dimensions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="20%"
                  outerRadius="90%"
                  data={fvsBreakdown}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={10}
                  />
                  <Legend
                    iconSize={10}
                    layout="horizontal"
                    verticalAlign="bottom"
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Digital Family Card */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Digital Family Card
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-lg mx-auto">
            <div
              className="rounded-2xl p-6 text-white relative overflow-hidden shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #1e3a5f 0%, #006a4e 60%, #14b8a6 100%)",
              }}
            >
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />

              <div className="flex items-center justify-between mb-6 relative">
                <div>
                  <p className="text-xs opacity-70 tracking-widest uppercase">Government of Bangladesh</p>
                  <h3 className="text-xl font-bold mt-0.5">Family Card 2.0</h3>
                </div>
                <Shield className="h-10 w-10 opacity-40" />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 relative">
                <div>
                  <p className="text-xs opacity-60">Card Number</p>
                  <p className="font-mono text-sm font-bold tracking-wider">FC-2026-DH-001234</p>
                </div>
                <div>
                  <p className="text-xs opacity-60">NID</p>
                  <p className="font-mono text-sm font-bold tracking-wider">1990123456789</p>
                </div>
                <div>
                  <p className="text-xs opacity-60">Card Holder</p>
                  <p className="text-sm font-semibold">Mohammad Ali</p>
                </div>
                <div>
                  <p className="text-xs opacity-60">Members</p>
                  <p className="text-sm font-semibold">5</p>
                </div>
              </div>

              <div className="flex items-end justify-between relative">
                <div>
                  <p className="text-xs opacity-60">Valid Through</p>
                  <p className="text-sm font-bold">12/2027</p>
                </div>
                {/* QR Code Placeholder */}
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                  <QrCode className="h-10 w-10 opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Row 5: Quick Actions - Secondary info cards with top accent */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <Card
              key={i}
              className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
            >
              <div className={`h-1 bg-gradient-to-r ${action.color}`} />
              <CardContent className="p-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{action.description}</p>
                <div className="flex items-center gap-1 mt-3 text-[#1e3a5f] text-xs font-semibold group-hover:gap-2 transition-all">
                  Open <ChevronRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
