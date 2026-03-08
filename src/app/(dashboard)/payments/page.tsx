"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { payments, disbursementCycle, monthlyDisbursementTrend } from "@/lib/mock-data";
import {
  Banknote,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Check,
  Loader2,
  Circle,
} from "lucide-react";
import {
  ComposedChart,
  Area,
  Bar,
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// Extend monthly data with failed transactions
const monthlyChartData = monthlyDisbursementTrend.map((item, i) => ({
  ...item,
  failed: [12, 8, 15, 9, 11, 7, 14, 10, 6, 13, 8, 5][i],
}));

// Radial bar data for payment methods
const paymentMethodData = [
  { name: "bKash", value: 45, fill: "#ec4899" },
  { name: "Nagad", value: 30, fill: "#8b5cf6" },
  { name: "Bank", value: 20, fill: "#3b82f6" },
  { name: "Cash", value: 5, fill: "#14b8a6" },
];

const statusStyles: Record<string, string> = {
  completed: "bg-green-100 text-green-800",
  processing: "bg-blue-100 text-blue-800",
  pending: "bg-yellow-100 text-yellow-800",
  failed: "bg-red-100 text-red-800",
};

export default function PaymentsPage() {
  const t = useTranslation("common");
  const [animatedValues, setAnimatedValues] = useState(["0", "0", "0", "0"]);

  const targetValues = ["45.2B", "2.1B", "147", "98.2%"];

  useEffect(() => {
    const duration = 1000;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValues([
        `${(45.2 * eased).toFixed(1)}B`,
        `${(2.1 * eased).toFixed(1)}B`,
        Math.round(147 * eased).toString(),
        `${(98.2 * eased).toFixed(1)}%`,
      ]);
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  const statCards = [
    {
      title: "Total Disbursed",
      value: `\u09F3${animatedValues[0]}`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
      trend: "+3.2%",
      trendUp: true,
    },
    {
      title: "Pending",
      value: `\u09F3${animatedValues[1]}`,
      icon: Clock,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
      trend: "-12.5%",
      trendUp: false,
    },
    {
      title: "Failed Transactions",
      value: animatedValues[2],
      icon: AlertTriangle,
      color: "#dc2626",
      lightBg: "bg-red-500/8",
      trend: "-8.7%",
      trendUp: false,
    },
    {
      title: "Success Rate",
      value: animatedValues[3],
      icon: CheckCircle2,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
      trend: "+0.5%",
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
              <Banknote className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Payment Overview</h1>
          <p className="text-white/70 mt-1">Monitor disbursements, track payment status, and manage transaction cycles</p>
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
                      <span className="text-xs text-gray-400">vs last cycle</span>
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

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composed Chart */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Monthly Disbursement & Failed Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={monthlyChartData}>
                <defs>
                  <linearGradient id="disbGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#6b7280" }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#6b7280" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="amount"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#disbGradient)"
                  name="Disbursement (Cr)"
                />
                <Bar
                  yAxisId="right"
                  dataKey="failed"
                  fill="#f42a41"
                  barSize={20}
                  radius={[4, 4, 0, 0]}
                  name="Failed Txns"
                  opacity={0.8}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radial Bar Chart - Payment Methods */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Payment Method Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="25%"
                outerRadius="90%"
                data={paymentMethodData}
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
            <div className="space-y-2 mt-2">
              {paymentMethodData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-100 rounded-full">
                      <div
                        className="h-2 rounded-full transition-all duration-700"
                        style={{ width: `${item.value}%`, backgroundColor: item.fill }}
                      />
                    </div>
                    <span className="text-sm font-bold w-10 text-right">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Disbursement Cycle Stepper */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <TrendingUp className="h-5 w-5 text-[#006a4e]" />
            Disbursement Cycle - March 2026
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between px-4">
            {disbursementCycle.phases.map((phase, index) => (
              <div key={phase.name} className="flex items-center flex-1 last:flex-none">
                {/* Step */}
                <div className="flex flex-col items-center">
                  <div
                    className={`
                      relative w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                      ${phase.status === "complete"
                        ? "bg-[#006a4e] border-[#006a4e] text-white"
                        : phase.status === "active"
                          ? "bg-white border-[#3b82f6] text-[#3b82f6]"
                          : "bg-gray-100 border-gray-300 text-gray-400"
                      }
                    `}
                  >
                    {phase.status === "complete" ? (
                      <Check className="h-5 w-5" />
                    ) : phase.status === "active" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <div className="absolute inset-0 rounded-full border-2 border-[#3b82f6] animate-ping opacity-20" />
                      </>
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </div>
                  <p className={`text-xs font-semibold mt-2 text-center max-w-[80px] ${
                    phase.status === "active" ? "text-[#3b82f6]" : phase.status === "complete" ? "text-[#006a4e]" : "text-gray-400"
                  }`}>
                    {phase.name}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {phase.date !== "-" ? phase.date : "Upcoming"}
                  </p>
                </div>
                {/* Connecting Line */}
                {index < disbursementCycle.phases.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 mt-[-24px]">
                    <div
                      className={`h-full rounded transition-all duration-500 ${
                        phase.status === "complete"
                          ? "bg-[#006a4e]"
                          : phase.status === "active"
                            ? "bg-gradient-to-r from-[#3b82f6] to-gray-300"
                            : "bg-gray-200"
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Reconciliation Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-4 border-t">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl">
              <p className="text-xs text-gray-500 font-medium">Treasury Allocated</p>
              <p className="text-xl font-bold text-[#1e3a5f]">
                {"\u09F3"}{(disbursementCycle.reconciliation.treasuryAllocated / 1e9).toFixed(2)}B
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl">
              <p className="text-xs text-gray-500 font-medium">BEFTN Settled</p>
              <p className="text-xl font-bold text-[#006a4e]">
                {"\u09F3"}{(disbursementCycle.reconciliation.beftnSettled / 1e9).toFixed(2)}B
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100/50 rounded-2xl">
              <p className="text-xs text-gray-500 font-medium">MFS Confirmed</p>
              <p className="text-xl font-bold text-[#c8a951]">
                {"\u09F3"}{(disbursementCycle.reconciliation.mfsConfirmed / 1e9).toFixed(2)}B
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Recent Payments */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-[#1e3a5f]">
            <span>Recent Payments</span>
            <Button variant="outline" size="sm" className="rounded-xl">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead className="font-semibold text-[#1e3a5f]">Transaction ID</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Beneficiary</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Amount</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Method</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Date</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.slice(0, 8).map((payment) => (
                  <TableRow key={payment.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    <TableCell className="font-mono text-sm text-gray-700">
                      {payment.transaction_id}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">{payment.beneficiary_name_en}</p>
                        <p className="text-xs text-gray-400">{payment.beneficiary_id}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-gray-900">
                      {"\u09F3"}{payment.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="rounded-full">{payment.payment_method}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {payment.payment_date}
                    </TableCell>
                    <TableCell>
                      <Badge className={`rounded-full ${statusStyles[payment.status]}`}>
                        {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                      </Badge>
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
