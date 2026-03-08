"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { beneficiaryList } from "@/lib/mock-data";
import {
  Users, UserCheck, UserX, ShieldAlert, Search, Eye, Edit, Plus,
  TrendingUp, TrendingDown, ChevronLeft, ChevronRight,
} from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

// ---------- inline chart data ----------
const registrationTrend = [
  { month: "Apr'25", registrations: 15000, approvals: 14200 },
  { month: "May'25", registrations: 16200, approvals: 15400 },
  { month: "Jun'25", registrations: 14800, approvals: 14100 },
  { month: "Jul'25", registrations: 17500, approvals: 16800 },
  { month: "Aug'25", registrations: 18200, approvals: 17300 },
  { month: "Sep'25", registrations: 19600, approvals: 18500 },
  { month: "Oct'25", registrations: 21000, approvals: 19800 },
  { month: "Nov'25", registrations: 20400, approvals: 19200 },
  { month: "Dec'25", registrations: 22300, approvals: 21100 },
  { month: "Jan'26", registrations: 23100, approvals: 21900 },
  { month: "Feb'26", registrations: 24500, approvals: 23200 },
  { month: "Mar'26", registrations: 25800, approvals: 24400 },
];

const statusDistribution = [
  { name: "Active", value: 65, color: "#006a4e" },
  { name: "Pending", value: 20, color: "#c8a951" },
  { name: "Suspended", value: 10, color: "#f42a41" },
  { name: "Graduated", value: 5, color: "#3b82f6" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Suspended: "bg-red-100 text-red-800",
  Inactive: "bg-gray-100 text-gray-600",
};

const districtOptions = ["All Districts", "Dhanmondi", "Mirpur", "Mohammadpur", "Uttara", "Gulshan", "Badda", "Tejgaon", "Banani", "Farmgate", "Shyamoli"];

export default function BeneficiariesPage() {
  const t = useTranslation("common");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [districtFilter, setDistrictFilter] = useState("All Districts");
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 8;

  const totalBeneficiaries = beneficiaryList.length;
  const activeBeneficiaries = beneficiaryList.filter((b) => b.status === "Active").length;
  const pendingBeneficiaries = beneficiaryList.filter((b) => b.status === "Pending").length;
  const flaggedBeneficiaries = beneficiaryList.filter(
    (b) => b.status === "Suspended" || b.status === "Inactive"
  ).length;

  const targetValues = [totalBeneficiaries, activeBeneficiaries, pendingBeneficiaries, flaggedBeneficiaries];

  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValues(targetValues.map((v) => Math.round(v * eased)));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  const filteredList = beneficiaryList.filter((b) => {
    const matchesSearch =
      searchQuery === "" ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.nid.includes(searchQuery) ||
      b.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    const matchesDistrict = districtFilter === "All Districts" || b.upazila === districtFilter;
    return matchesSearch && matchesStatus && matchesDistrict;
  });

  const totalPages = Math.ceil(filteredList.length / rowsPerPage);
  const paginatedList = filteredList.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const statCards = [
    { title: "Total Beneficiaries", value: animatedValues[0].toLocaleString(), icon: Users, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8", trend: "+12.5%", trendUp: true, sparkline: [40, 45, 42, 50, 48, 55, 53, 60, 58, 65, 62, 68] },
    { title: "Active", value: animatedValues[1].toLocaleString(), icon: UserCheck, color: "#006a4e", lightBg: "bg-[#006a4e]/8", trend: "+8.3%", trendUp: true, sparkline: [35, 38, 40, 42, 44, 46, 45, 48, 50, 52, 54, 56] },
    { title: "Pending Verification", value: animatedValues[2].toLocaleString(), icon: ShieldAlert, color: "#b8941f", lightBg: "bg-[#c8a951]/10", trend: "-5.1%", trendUp: false, sparkline: [20, 22, 18, 16, 19, 15, 14, 12, 13, 11, 10, 9] },
    { title: "Flagged", value: animatedValues[3].toLocaleString(), icon: UserX, color: "#dc2626", lightBg: "bg-red-500/8", trend: "+2.4%", trendUp: true, sparkline: [5, 6, 5, 7, 6, 8, 7, 9, 8, 10, 9, 11] },
  ];

  const statusOptions = ["All", "Active", "Pending", "Suspended", "Inactive"];

  const fvsBar = (score: number) => {
    const color = score >= 80 ? "#006a4e" : score >= 60 ? "#c8a951" : "#f42a41";
    const bgColor = score >= 80 ? "bg-green-100" : score >= 60 ? "bg-yellow-100" : "bg-red-100";
    return (
      <div className="flex items-center gap-2">
        <div className={`w-20 h-2.5 rounded-full ${bgColor}`}>
          <div
            className="h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${score}%`, backgroundColor: color }}
          />
        </div>
        <span className="text-xs font-semibold" style={{ color }}>{score}</span>
      </div>
    );
  };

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
              <Users className="h-5 w-5" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm rounded-full">
              Management
            </Badge>
          </div>
          <h1 className="text-2xl font-bold">Beneficiary Management</h1>
          <p className="text-white/70 mt-1">View, search, and manage all registered beneficiaries across programs</p>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          const sparkMax = Math.max(...stat.sparkline);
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
            <CardContent className="p-5 pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-5 w-5" style={{ color: stat.color }} />
                </div>
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    stat.trendUp
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {stat.trendUp ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {stat.trend}
                </div>
              </div>

              <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight mb-3">{stat.value}</p>

              {/* Mini sparkline */}
              <div className="flex items-end gap-[3px] h-8 mt-auto">
                {stat.sparkline.map((v: number, i: number) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm transition-all duration-300"
                    style={{
                      height: `${(v / sparkMax) * 100}%`,
                      backgroundColor: i === stat.sparkline.length - 1 ? stat.color : `${stat.color}25`,
                      opacity: 0.6 + (i / stat.sparkline.length) * 0.4,
                    }}
                  />
                ))}
              </div>

              <p className="text-xs text-gray-400 mt-2">vs last month</p>
            </CardContent>
          </Card>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Monthly Registration Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={registrationTrend}>
                <defs>
                  <linearGradient id="benRegGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="benAppGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#006a4e" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#006a4e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="registrations" stroke="#3b82f6" strokeWidth={2.5} fill="url(#benRegGradient)" name="Registrations" />
                <Area type="monotone" dataKey="approvals" stroke="#006a4e" strokeWidth={2.5} fill="url(#benAppGradient)" name="Approvals" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={statusDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value" stroke="none">
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: "16px", border: "none", boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}
                  formatter={(value) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {statusDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-600">{item.name}</span>
                  <span className="text-xs font-bold ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Search + Filters */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by Name, NID, or ID..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="pl-9 rounded-xl border-gray-200 bg-gray-50/80 focus:bg-white"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {statusOptions.map((status) => (
                <Button
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setStatusFilter(status); setCurrentPage(1); }}
                  className={`rounded-xl ${
                    statusFilter === status
                      ? "bg-[#1e3a5f] hover:bg-[#162d4a] text-white shadow-md"
                      : "hover:bg-[#1e3a5f]/10"
                  }`}
                >
                  {status}
                </Button>
              ))}
            </div>
            <select
              value={districtFilter}
              onChange={(e) => { setDistrictFilter(e.target.value); setCurrentPage(1); }}
              className="h-9 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
            >
              {districtOptions.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <Button className="bg-[#006a4e] hover:bg-[#005a3e] text-white rounded-xl shadow-md">
              <Plus className="h-4 w-4 mr-1" /> New Registration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Data Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">Beneficiary Registry</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl border border-gray-100 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead className="font-semibold text-[#1e3a5f]">NID</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Name</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">District</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Upazila</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">FVS Score</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedList.map((beneficiary, idx) => (
                  <TableRow key={beneficiary.id} className={`hover:bg-[#1e3a5f]/5 transition-colors ${idx % 2 !== 0 ? "bg-gray-50/40" : ""}`}>
                    <TableCell className="font-mono text-sm text-gray-700">{beneficiary.nid}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">{beneficiary.name}</p>
                        <p className="text-xs text-gray-400">{beneficiary.id}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">Dhaka</TableCell>
                    <TableCell className="text-gray-600">{beneficiary.upazila}</TableCell>
                    <TableCell>
                      <Badge className={`rounded-full ${statusStyles[beneficiary.status] || "bg-gray-100"}`}>
                        {beneficiary.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{fvsBar(beneficiary.fvs)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-[#1e3a5f]/10 rounded-xl">
                          <Eye className="h-4 w-4 text-[#1e3a5f]" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 rounded-xl">
                          <Edit className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
            <span>
              Showing {((currentPage - 1) * rowsPerPage) + 1}-{Math.min(currentPage * rowsPerPage, filteredList.length)} of {filteredList.length} beneficiaries
            </span>
            <div className="flex gap-1 items-center">
              <Button variant="outline" size="sm" className="rounded-xl" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant="outline"
                  size="sm"
                  className={`rounded-xl w-9 ${currentPage === page ? "bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md" : ""}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="sm" className="rounded-xl" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
