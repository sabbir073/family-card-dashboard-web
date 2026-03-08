"use client";

import { useMemo } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { surveys } from "@/lib/mock-data";
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ClipboardList, CheckCircle2, Clock } from "lucide-react";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

const statusColors: Record<string, string> = {
  approved: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  rejected: "bg-red-100 text-red-800",
  revision_required: "bg-orange-100 text-orange-800",
};

const statusLabels: Record<string, string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  revision_required: "Revision",
};


export default function FieldOfficerSurveysPage() {
  const t = useTranslation("common");

  const totalSurveys = surveys.length;
  const completedSurveys = surveys.filter((s) => s.status === "approved").length;
  const pendingSurveys = surveys.filter((s) => s.status === "pending" || s.status === "revision_required").length;

  // Pie chart: survey status distribution
  const pieData = useMemo(() => {
    const statusCounts: Record<string, number> = {};
    surveys.forEach((s) => {
      const label = statusLabels[s.status] || s.status;
      statusCounts[label] = (statusCounts[label] || 0) + 1;
    });
    const colors: Record<string, string> = {
      Approved: "#14b8a6",
      Pending: "#f59e0b",
      Rejected: "#f42a41",
      Revision: "#ec4899",
    };
    return Object.entries(statusCounts).map(([name, value]) => ({
      name,
      value,
      color: colors[name] || "#3b82f6",
    }));
  }, []);

  // Bar chart: surveys by district
  const districtData = useMemo(() => {
    const districtCounts: Record<string, number> = {};
    surveys.forEach((s) => {
      districtCounts[s.district_en] = (districtCounts[s.district_en] || 0) + 1;
    });
    return Object.entries(districtCounts)
      .map(([district, count]) => ({ district, count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const statCards = [
    { label: "Total Surveys", value: totalSurveys, icon: ClipboardList, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
    { label: "Completed", value: completedSurveys, icon: CheckCircle2, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
    { label: "Pending", value: pendingSurveys, icon: Clock, color: "#f59e0b", lightBg: "bg-[#f59e0b]/8" },
  ];

  return (
    <div className="space-y-6">
      {/* Premium Gradient Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <ClipboardList className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">
            {t("surveys", "Survey Management")}
          </h1>
          <p className="text-white/70 mt-1">
            Household verification surveys overview and tracking
          </p>
        </div>
      </div>

      {/* Row 1: 3 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`h-14 w-14 rounded-2xl ${stat.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-7 w-7" style={{ color: stat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Survey Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Surveys by District
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="district" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Surveys">
                  {districtData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Survey Table */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
              <ClipboardList className="h-4 w-4 text-[#1e3a5f]" />
            </div>
            Survey Records ({surveys.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Household</TableHead>
                <TableHead>Officer</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>{t("status", "Status")}</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {surveys.map((survey) => (
                <TableRow key={survey.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                  <TableCell className="font-mono text-sm">{survey.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{survey.beneficiary_name_en}</p>
                      <p className="text-xs text-gray-400">{survey.upazila_en}, {survey.union_en}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{survey.officer_name_en}</TableCell>
                  <TableCell>{survey.district_en}</TableCell>
                  <TableCell className="text-sm">{survey.submitted_date}</TableCell>
                  <TableCell>
                    <Badge className={`${statusColors[survey.status]} rounded-full`}>
                      {statusLabels[survey.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`font-bold text-sm px-2 py-0.5 rounded-full ${
                        survey.family_score <= 30
                          ? "bg-green-50 text-green-700"
                          : survey.family_score <= 55
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {survey.family_score}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
