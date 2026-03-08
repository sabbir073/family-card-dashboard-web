"use client";

import { useState, useMemo, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { payments } from "@/lib/mock-data";
import {
  Search,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  History,
  Receipt,
  Banknote,
  Hash,
  TrendingUp,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// Generate 30 days of transaction volume data
const dailyTransactionData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 1, 5 + i);
  const dayStr = `${date.toLocaleString("en", { month: "short" })} ${date.getDate()}`;
  const base = 800 + Math.floor(Math.random() * 400);
  // Weekend dip
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;
  const volume = isWeekend ? Math.floor(base * 0.4) : base;
  const amount = volume * (2500 + Math.floor(Math.random() * 1500));
  return { day: dayStr, volume, amount: Math.round(amount / 1e6) };
});

const statusStyles: Record<string, string> = {
  completed: "bg-green-100 text-green-800",
  processing: "bg-blue-100 text-blue-800",
  pending: "bg-yellow-100 text-yellow-800",
  failed: "bg-red-100 text-red-800",
};

const ITEMS_PER_PAGE = 10;

export default function PaymentHistoryPage() {
  const t = useTranslation("common");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0]);

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchesSearch =
        searchQuery === "" ||
        p.transaction_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.beneficiary_name_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.beneficiary_id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      const matchesMethod = methodFilter === "all" || p.payment_method === methodFilter;
      const matchesDateFrom = !dateFrom || p.payment_date >= dateFrom;
      const matchesDateTo = !dateTo || p.payment_date <= dateTo;
      return matchesSearch && matchesStatus && matchesMethod && matchesDateFrom && matchesDateTo;
    });
  }, [searchQuery, statusFilter, methodFilter, dateFrom, dateTo]);

  const totalPages = Math.ceil(filteredPayments.length / ITEMS_PER_PAGE);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const totalAmount = filteredPayments.reduce((s, p) => s + p.amount, 0);
  const avgAmount = filteredPayments.length > 0 ? Math.round(totalAmount / filteredPayments.length) : 0;

  useEffect(() => {
    const targets = [filteredPayments.length, totalAmount, avgAmount];
    const duration = 800;
    const steps = 30;
    let step = 0;
    setAnimatedValues([0, 0, 0]);
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setAnimatedValues(targets.map((v) => Math.round(v * eased)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [filteredPayments.length, totalAmount, avgAmount]);

  const summaryCards = [
    {
      title: "Total Transactions",
      value: animatedValues[0].toLocaleString(),
      icon: Hash,
      color: "#1e3a5f",
      lightBg: "bg-[#1e3a5f]/8",
    },
    {
      title: "Total Amount",
      value: `\u09F3${animatedValues[1].toLocaleString()}`,
      icon: Banknote,
      color: "#006a4e",
      lightBg: "bg-[#006a4e]/8",
    },
    {
      title: "Average Amount",
      value: `\u09F3${animatedValues[2].toLocaleString()}`,
      icon: Receipt,
      color: "#7c3aed",
      lightBg: "bg-[#8b5cf6]/8",
    },
    {
      title: "Date Range",
      value: "Oct 2025 - Mar 2026",
      icon: Calendar,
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
                <History className="h-5 w-5" />
              </div>
            </div>
            <h1 className="text-2xl font-bold">Payment History</h1>
            <p className="text-white/70 mt-1">View and search all payment transactions across programs</p>
          </div>
          <Button className="bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm rounded-xl border-0">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Row 1: Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((stat) => {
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
                    <p className="text-xl font-bold mt-1 text-gray-900">{stat.value}</p>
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

      {/* Row 2: Area Chart - Daily Volume */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <TrendingUp className="h-5 w-5" />
            Daily Transaction Volume (Last 30 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={dailyTransactionData}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#6b7280" }} interval={4} />
              <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "none",
                  borderRadius: "16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#8b5cf6"
                strokeWidth={2.5}
                fill="url(#volGrad)"
                name="Transactions"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Row 3: Filters */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by Transaction ID, Beneficiary Name, or ID..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="pl-9 rounded-xl border-gray-200 bg-gray-50/80"
              />
            </div>
            <div className="flex gap-3 items-center flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1); }}
                  className="w-[150px] rounded-xl border-gray-200 bg-gray-50/80"
                />
                <span className="text-gray-400 text-sm">to</span>
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1); }}
                  className="w-[150px] rounded-xl border-gray-200 bg-gray-50/80"
                />
              </div>
              <select
                className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <select
                className="h-10 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                value={methodFilter}
                onChange={(e) => { setMethodFilter(e.target.value); setCurrentPage(1); }}
              >
                <option value="all">All Methods</option>
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="Bank">Bank</option>
                <option value="Rocket">Rocket</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Transaction Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <History className="h-5 w-5" />
            Transaction Records
            <Badge variant="outline" className="ml-2 rounded-full">
              {filteredPayments.length} transactions
            </Badge>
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
                  <TableHead className="font-semibold text-[#1e3a5f]">District</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Date</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedPayments.map((payment) => (
                  <TableRow key={payment.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    <TableCell className="font-mono text-sm text-gray-700">
                      {payment.transaction_id}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">{payment.beneficiary_name_en}</p>
                        <p className="text-xs text-gray-400">{payment.program_en}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-gray-900">
                      {"\u09F3"}{payment.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="rounded-full">{payment.payment_method}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">{payment.district_en}</TableCell>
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

          {paginatedPayments.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No transactions found matching your criteria.
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-gray-500">
              Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredPayments.length)} to{" "}
              {Math.min(currentPage * ITEMS_PER_PAGE, filteredPayments.length)} of{" "}
              {filteredPayments.length} transactions
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-xl w-9 ${
                    currentPage === page ? "bg-[#1e3a5f] text-white rounded-xl shadow-md border-[#1e3a5f]" : ""
                  }`}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
