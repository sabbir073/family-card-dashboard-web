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
import {
  Banknote,
  Users,
  CheckCircle2,
  Calendar,
  Download,
  Layers,
} from "lucide-react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

// District disbursement data for horizontal bar chart
const districtDisbursement = [
  { district: "Dhaka", amount: 1240, color: "#1e3a5f" },
  { district: "Chattogram", amount: 980, color: "#3b82f6" },
  { district: "Rajshahi", amount: 720, color: "#8b5cf6" },
  { district: "Khulna", amount: 650, color: "#006a4e" },
  { district: "Rangpur", amount: 580, color: "#14b8a6" },
  { district: "Sylhet", amount: 490, color: "#ec4899" },
  { district: "Barishal", amount: 380, color: "#f59e0b" },
  { district: "Mymensingh", amount: 340, color: "#c8a951" },
];

// Mock batch data
const batchData = [
  { id: "BATCH-2026-03-001", district: "Dhaka", beneficiaries: 226000, amount: 452000000, status: "Completed", date: "2026-03-01", method: "bKash", cycle: "March 2026" },
  { id: "BATCH-2026-03-002", district: "Chattogram", beneficiaries: 156000, amount: 312000000, status: "Completed", date: "2026-03-01", method: "Nagad", cycle: "March 2026" },
  { id: "BATCH-2026-03-003", district: "Rajshahi", beneficiaries: 99000, amount: 198000000, status: "Processing", date: "2026-03-02", method: "bKash", cycle: "March 2026" },
  { id: "BATCH-2026-03-004", district: "Khulna", beneficiaries: 88000, amount: 176000000, status: "Processing", date: "2026-03-02", method: "Bank", cycle: "March 2026" },
  { id: "BATCH-2026-03-005", district: "Barishal", beneficiaries: 67000, amount: 134000000, status: "Pending", date: "2026-03-03", method: "Nagad", cycle: "March 2026" },
  { id: "BATCH-2026-03-006", district: "Sylhet", beneficiaries: 78000, amount: 156000000, status: "Pending", date: "2026-03-03", method: "bKash", cycle: "March 2026" },
  { id: "BATCH-2026-03-007", district: "Rangpur", beneficiaries: 94000, amount: 188000000, status: "Pending", date: "2026-03-04", method: "Rocket", cycle: "March 2026" },
  { id: "BATCH-2026-03-008", district: "Mymensingh", beneficiaries: 56000, amount: 112000000, status: "Failed", date: "2026-03-02", method: "bKash", cycle: "March 2026" },
  { id: "BATCH-2026-02-001", district: "Dhaka", beneficiaries: 224000, amount: 448000000, status: "Completed", date: "2026-02-10", method: "bKash", cycle: "February 2026" },
  { id: "BATCH-2026-02-002", district: "Chattogram", beneficiaries: 154000, amount: 308000000, status: "Completed", date: "2026-02-10", method: "Nagad", cycle: "February 2026" },
  { id: "BATCH-2026-02-003", district: "Rajshahi", beneficiaries: 97000, amount: 194000000, status: "Completed", date: "2026-02-11", method: "bKash", cycle: "February 2026" },
  { id: "BATCH-2026-02-004", district: "Khulna", beneficiaries: 86000, amount: 172000000, status: "Completed", date: "2026-02-11", method: "Bank", cycle: "February 2026" },
];

const batchStatusStyles: Record<string, string> = {
  Completed: "bg-green-100 text-green-800",
  Processing: "bg-blue-100 text-blue-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Failed: "bg-red-100 text-red-800",
};

const cycles = ["March 2026", "February 2026", "January 2026", "December 2025"];

export default function DisbursementsPage() {
  const t = useTranslation("common");
  const [selectedCycle, setSelectedCycle] = useState("March 2026");
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0]);

  const filteredBatches = batchData.filter((b) => b.cycle === selectedCycle);
  const totalAmount = filteredBatches.reduce((s, b) => s + b.amount, 0);
  const totalBeneficiaries = filteredBatches.reduce((s, b) => s + b.beneficiaries, 0);
  const completedBatches = filteredBatches.filter((b) => b.status === "Completed").length;
  const completionRate = filteredBatches.length > 0 ? Math.round((completedBatches / filteredBatches.length) * 100) : 0;

  useEffect(() => {
    const targets = [totalAmount / 1e6, totalBeneficiaries, completionRate];
    const duration = 800;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;
    setAnimatedValues([0, 0, 0]);
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setAnimatedValues(targets.map((v) => Math.round(v * eased)));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [selectedCycle, totalAmount, totalBeneficiaries, completionRate]);

  const statCards = [
    {
      title: "Total Amount",
      value: `\u09F3${animatedValues[0].toLocaleString()}M`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
    },
    {
      title: "Total Beneficiaries",
      value: animatedValues[1].toLocaleString(),
      icon: Users,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
    },
    {
      title: "Completion Rate",
      value: `${animatedValues[2]}%`,
      icon: CheckCircle2,
      color: "#b8941f",
      lightBg: "bg-[#c8a951]/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <Layers className="h-5 w-5" />
              </div>
            </div>
            <h1 className="text-2xl font-bold">Disbursement Management</h1>
            <p className="text-white/70 mt-1">Manage and track disbursement batches across all districts</p>
          </div>
          <Button className="bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm rounded-xl border-0">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }}
              />
              <CardContent className="p-5 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" style={{ color: stat.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Row 2: District Bar Chart */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">District-wise Disbursement (in Crore BDT)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={380}>
            <BarChart data={districtDisbursement} layout="vertical" margin={{ left: 20 }}>
              <defs>
                {districtDisbursement.map((entry, index) => (
                  <linearGradient key={`grad-${index}`} id={`distGrad-${index}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={entry.color} stopOpacity={0.7} />
                    <stop offset="100%" stopColor={entry.color} stopOpacity={1} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#6b7280" }} />
              <YAxis dataKey="district" type="category" width={100} tick={{ fontSize: 12, fill: "#374151", fontWeight: 500 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "none",
                  borderRadius: "16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                }}
                formatter={(value) => [`\u09F3${value} Cr`, "Amount"]}
              />
              <Bar dataKey="amount" barSize={28} radius={[0, 8, 8, 0]}>
                {districtDisbursement.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#distGrad-${index})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Row 3: Cycle Selector + Batch Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-[#1e3a5f]">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Disbursement Batches
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-500 font-normal">Cycle:</span>
              <select
                value={selectedCycle}
                onChange={(e) => setSelectedCycle(e.target.value)}
                className="h-9 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                {cycles.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead className="font-semibold text-[#1e3a5f]">Batch ID</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">District</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Method</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Beneficiaries</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Amount (BDT)</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Date</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBatches.map((batch) => (
                  <TableRow key={batch.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    <TableCell className="font-mono text-sm font-medium text-gray-700">{batch.id}</TableCell>
                    <TableCell className="font-medium text-gray-900">{batch.district}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="rounded-full">{batch.method}</Badge>
                    </TableCell>
                    <TableCell className="font-semibold">{batch.beneficiaries.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold text-gray-900">
                      {"\u09F3"}{(batch.amount / 1e6).toFixed(0)}M
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">{batch.date}</TableCell>
                    <TableCell>
                      <Badge className={`rounded-full ${batchStatusStyles[batch.status]}`}>
                        {batch.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredBatches.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No batches found for the selected cycle.
            </div>
          )}

          {/* Summary Footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t text-sm text-gray-500">
            <span>Showing {filteredBatches.length} batches for {selectedCycle}</span>
            <span>
              Completed: <strong className="text-[#006a4e]">{completedBatches}</strong> / {filteredBatches.length}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
