"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { womenEmpowerment } from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  GraduationCap,
  Banknote,
  Star,
  TrendingUp,
  Heart,
  Quote,
  Award,
} from "lucide-react";

// ---------- inline data ----------
const enrollmentTrend = [
  { month: "Apr", enrolled: 32000 },
  { month: "May", enrolled: 35000 },
  { month: "Jun", enrolled: 38000 },
  { month: "Jul", enrolled: 41000 },
  { month: "Aug", enrolled: 44000 },
  { month: "Sep", enrolled: 46000 },
  { month: "Oct", enrolled: 49000 },
  { month: "Nov", enrolled: 52000 },
  { month: "Dec", enrolled: 54000 },
  { month: "Jan", enrolled: 57000 },
  { month: "Feb", enrolled: 60000 },
  { month: "Mar", enrolled: 63500 },
];

const participationBreakdown = [
  { name: "Training", value: 35 },
  { name: "Micro-loans", value: 28 },
  { name: "Savings", value: 22 },
  { name: "Education", value: 15 },
];

const divisionParticipation = [
  { division: "Dhaka", women: 18500 },
  { division: "Chittagong", women: 14200 },
  { division: "Rajshahi", women: 11800 },
  { division: "Sylhet", women: 8400 },
  { division: "Khulna", women: 9200 },
  { division: "Barisal", women: 6800 },
  { division: "Rangpur", women: 7500 },
  { division: "Mymensingh", women: 5100 },
];

const successStories = [
  {
    name: "Rashida Begum",
    location: "Dhanmondi, Dhaka",
    quote: "The sewing training program changed my life. I now run a small tailoring business and support my family of five independently.",
    program: "Sewing Training",
    income: "+340%",
  },
  {
    name: "Amina Khatun",
    location: "Mirpur, Dhaka",
    quote: "With the micro-loan from BRAC, I started poultry farming. Within 8 months, I repaid the loan and expanded my operation.",
    program: "Micro-loan",
    income: "+220%",
  },
  {
    name: "Josna Akter",
    location: "Rajshahi",
    quote: "Financial literacy classes taught me how to save. My family now has an emergency fund and my children never miss school.",
    program: "Financial Literacy",
    income: "+180%",
  },
];

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

export default function WomenEmpowermentPage() {
  const t = useTranslation("common");
  const { savingsGoal, trainingPrograms, loanProducts } = womenEmpowerment;
  const savingsPercent = Math.round((savingsGoal.current / savingsGoal.target) * 100);

  const statCards = [
    { title: "Women Beneficiaries", value: "63,500", icon: Users, color: "#dc2626", lightBg: "bg-red-500/8", change: "+5.8%" },
    { title: "Training Programs", value: "4", icon: GraduationCap, color: "#7c3aed", lightBg: "bg-[#7c3aed]/8", change: "Active" },
    { title: "Micro-loans Disbursed", value: "2,450", icon: Banknote, color: "#006a4e", lightBg: "bg-[#006a4e]/8", change: "+12%" },
    { title: "Empowerment Score", value: "78.4", icon: Star, color: "#b8941f", lightBg: "bg-[#c8a951]/10", change: "+6.2" },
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
              <Heart className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Women Empowerment</h1>
          <p className="text-white/70 mt-1">Training, micro-finance, and savings programs for women beneficiaries</p>
        </div>
      </div>

      {/* Row 1: 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    <div className="flex items-center gap-1 mt-2">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
                        <TrendingUp className="h-3 w-3" />
                        {card.change}
                      </span>
                    </div>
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

      {/* Row 2: AreaChart + PieChart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Women Beneficiary Enrollment Trend</CardTitle>
            <CardDescription>Monthly enrollment over 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={enrollmentTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="womenGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ec4899" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    formatter={(val) => [Number(val).toLocaleString(), "Enrolled"]}
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Area type="monotone" dataKey="enrolled" stroke="#ec4899" fill="url(#womenGrad)" strokeWidth={3} name="Women Enrolled" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Program Participation</CardTitle>
            <CardDescription>Breakdown by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={participationBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }: { name?: string; value?: number }) => `${name ?? ""} ${value ?? 0}%`}
                  >
                    {participationBreakdown.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i]} />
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

      {/* Row 3: Savings Progress */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
            <Banknote className="h-5 w-5" />
            Collective Savings Progress
          </CardTitle>
          <CardDescription>Women beneficiaries collective savings toward annual target</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">
              {savingsGoal.currency}{savingsGoal.current.toLocaleString()} of {savingsGoal.currency}{savingsGoal.target.toLocaleString()} target
            </span>
            <span className="text-2xl font-bold text-[#006a4e]">{savingsPercent}%</span>
          </div>
          <div className="w-full h-6 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out relative"
              style={{
                width: `${savingsPercent}%`,
                background: "linear-gradient(90deg, #006a4e, #14b8a6, #3b82f6)",
              }}
            >
              <div className="absolute inset-0 rounded-full opacity-30 bg-gradient-to-t from-transparent to-white" />
            </div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Training Programs + Micro-loan Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Programs Table */}
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Training Programs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead>Program</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Enrollment</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trainingPrograms.map((tp) => {
                  const pct = Math.round((tp.enrolled / tp.seats) * 100);
                  return (
                    <TableRow key={tp.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                      <TableCell className="font-medium">{tp.name}</TableCell>
                      <TableCell className="text-gray-500">{tp.duration}</TableCell>
                      <TableCell className="text-gray-500 text-xs">{tp.startDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${pct}%`,
                                background: pct >= 100
                                  ? "linear-gradient(90deg, #f42a41, #f87171)"
                                  : "linear-gradient(90deg, #8b5cf6, #a78bfa)",
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">{tp.enrolled}/{tp.seats}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Micro-loan Products */}
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f] flex items-center gap-2">
              <Banknote className="h-5 w-5" />
              Micro-loan Products
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {loanProducts.map((lp) => (
              <div
                key={lp.id}
                className="p-4 rounded-2xl border-2 border-gray-100 hover:border-[#006a4e]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{lp.name}</h4>
                  <Badge className="rounded-full bg-green-50 text-green-700">{lp.rate} rate</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-gray-400 text-xs">Amount</p>
                    <p className="font-medium text-gray-700">{lp.amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Term</p>
                    <p className="font-medium text-gray-700">{lp.term}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Provider</p>
                    <p className="font-medium text-[#006a4e]">{lp.provider}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Row 5: Division-wise participation BarChart */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-[#1e3a5f]">Division-wise Women Participation</CardTitle>
          <CardDescription>Number of women beneficiaries per division</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={divisionParticipation} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                <defs>
                  <linearGradient id="womenBarGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis type="category" dataKey="division" tick={{ fill: "#6b7280", fontSize: 12 }} width={80} />
                <Tooltip
                  formatter={(val) => [Number(val).toLocaleString(), "Women"]}
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Bar dataKey="women" fill="url(#womenBarGrad)" radius={[0, 8, 8, 0]} name="Women Beneficiaries" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 6: Success Stories */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <Heart className="h-5 w-5 text-[#ec4899]" />
          Success Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {successStories.map((story, i) => (
            <Card
              key={i}
              className="rounded-2xl shadow-lg border-0 overflow-hidden hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 relative"
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${CHART_COLORS[i]}15, transparent 60%)`,
                }}
              />
              <CardContent className="p-6 relative">
                <Quote className="h-8 w-8 mb-3 opacity-20" style={{ color: CHART_COLORS[i] }} />
                <p className="text-gray-600 text-sm leading-relaxed italic mb-4">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{story.name}</p>
                    <p className="text-xs text-gray-400">{story.location}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1 rounded-full border-[#006a4e] text-[#006a4e]">
                      {story.program}
                    </Badge>
                    <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                      <Award className="h-3 w-3" />
                      Income {story.income}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
