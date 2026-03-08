"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  fieldOfficerDashboard,
  fieldOfficerProfile,
} from "@/lib/mock-data";
import {
  BarChart, Bar, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  ClipboardCheck, CheckCircle2, RefreshCw, Star,
  MapPin, Clock, Smartphone, Battery, HardDrive, Wifi,
} from "lucide-react";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6"];

// Generate 7-day task completion data
const weekDays = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const weeklyTaskData = weekDays.map((day, i) => ({
  day,
  Completed: [5, 4, 7, 6, 8, 3, 2][i],
  Assigned: [8, 6, 9, 8, 10, 5, 3][i],
}));

// Quality metrics for RadialBarChart
const qualityMetrics = [
  { name: "Survey Quality", value: 92, fill: "#3b82f6" },
  { name: "Data Accuracy", value: 88, fill: "#8b5cf6" },
  { name: "Timeliness", value: 78, fill: "#ec4899" },
  { name: "Coverage", value: 85, fill: "#14b8a6" },
];

const statCards = [
  { label: "Today's Tasks", value: fieldOfficerDashboard.todaysTasks, icon: ClipboardCheck, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
  { label: "Completed", value: fieldOfficerDashboard.completed, icon: CheckCircle2, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
  { label: "Pending Sync", value: fieldOfficerDashboard.pendingSync, icon: RefreshCw, color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
  { label: "Quality Score", value: `${fieldOfficerDashboard.qualityScore}%`, icon: Star, color: "#dc2626", lightBg: "bg-red-500/8" },
];

const typeColors: Record<string, string> = {
  "New Registration": "bg-blue-100 text-blue-800",
  "Re-verification": "bg-purple-100 text-purple-800",
  "Spot Check": "bg-orange-100 text-orange-800",
};

export default function FieldOfficerDashboardPage() {
  const t = useTranslation("fieldOfficer");

  const device = fieldOfficerProfile.device;
  const batteryColor = device.battery > 60 ? "#14b8a6" : device.battery > 30 ? "#f59e0b" : "#f42a41";

  return (
    <div className="space-y-6">
      {/* Page Header - Gradient Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">
            {t("title", "Field Officer Dashboard")}
          </h1>
          <p className="text-white/70 mt-1">
            {t("subtitle", "Daily operations, tasks, and performance overview")}
          </p>
        </div>
      </div>

      {/* Row 1: 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }} />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`h-11 w-11 rounded-2xl ${stat.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" style={{ color: stat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-2 bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Weekly Task Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyTaskData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Bar dataKey="Assigned" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Completed" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-2 bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Quality Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="20%"
                outerRadius="90%"
                data={qualityMetrics}
                startAngle={180}
                endAngle={-180}
                barSize={16}
              >
                <RadialBar
                  dataKey="value"
                  cornerRadius={8}
                  background={{ fill: "#f3f4f6" }}
                  label={{ position: "insideStart", fill: "#fff", fontSize: 11 }}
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
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Today's Assignments - Timeline */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
          <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" />
            Today&apos;s Assignments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-teal-400" />
            <div className="space-y-4">
              {fieldOfficerDashboard.assignments.map((assignment, idx) => (
                <div key={assignment.id} className="relative pl-10">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-[8px] top-3 h-4 w-4 rounded-full border-2 border-white shadow-md"
                    style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                  />
                  <Card className="rounded-2xl shadow-md border-0 bg-gradient-to-r from-gray-50 to-white hover:bg-[#1e3a5f]/5 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">
                            {assignment.household}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {assignment.address}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge className={`rounded-full ${typeColors[assignment.type] || "bg-gray-100 text-gray-800"}`}>
                            {assignment.type}
                          </Badge>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {assignment.time}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Row 4: Sync Status / Device Info */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
          <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Device & Sync Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Battery */}
            <div className="relative flex items-center gap-4 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-400">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl" style={{ backgroundColor: batteryColor }} />
              <div
                className="h-12 w-12 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${batteryColor}15` }}
              >
                <Battery className="h-6 w-6" style={{ color: batteryColor }} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Battery</p>
                <p className="text-xl font-bold" style={{ color: batteryColor }}>
                  {device.battery}%
                </p>
                <div className="w-24 bg-gray-200 rounded-full h-1.5 mt-1">
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: `${device.battery}%`, backgroundColor: batteryColor }}
                  />
                </div>
              </div>
            </div>

            {/* Storage */}
            <div className="relative flex items-center gap-4 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-400">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-purple-500" />
              <div className="h-12 w-12 rounded-2xl flex items-center justify-center bg-purple-50">
                <HardDrive className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Storage Used</p>
                <p className="text-xl font-bold text-purple-600">{device.storage}</p>
                <p className="text-xs text-gray-400">{device.model}</p>
              </div>
            </div>

            {/* Last Sync */}
            <div className="relative flex items-center gap-4 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-400">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-blue-500" />
              <div className="h-12 w-12 rounded-2xl flex items-center justify-center bg-blue-50">
                <Wifi className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Sync</p>
                <p className="text-lg font-bold text-blue-600">{device.lastSync}</p>
                <p className="text-xs text-gray-400">App v{device.appVersion}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
