"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  tcbInventoryData,
  tcbDistributionPoints,
  tcbDistributionEvents,
} from "@/lib/mock-data";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Package, Truck, MapPin, Calendar, Users,
} from "lucide-react";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  "Low Stock": "bg-yellow-100 text-yellow-800",
  Critical: "bg-red-100 text-red-800",
  Finishing: "bg-orange-100 text-orange-800",
  Completed: "bg-blue-100 text-blue-800",
};

const pieStatusData = (() => {
  const active = tcbDistributionPoints.filter((p) => p.status === "Active").length;
  const low = tcbDistributionPoints.filter((p) => p.status === "Low Stock").length;
  const critical = tcbDistributionPoints.filter((p) => p.status === "Critical").length;
  return [
    { name: "Active", value: active, color: "#14b8a6" },
    { name: "Low Stock", value: low, color: "#f59e0b" },
    { name: "Critical", value: critical, color: "#f42a41" },
  ];
})();

const barChartData = tcbInventoryData.map((item) => ({
  name: item.item,
  Allocated: item.quantity,
  Distributed: item.distributed,
}));

const totalStock = tcbInventoryData.reduce((s, i) => s + i.quantity, 0);
const totalDistributed = tcbInventoryData.reduce((s, i) => s + i.distributed, 0);
const totalFamiliesServed = tcbDistributionEvents.reduce((s, e) => s + e.familiesServed, 0);

const colorToLightBg: Record<string, string> = {
  "#1e3a5f": "bg-[#1e3a5f]/8",
  "#006a4e": "bg-[#006a4e]/8",
  "#8b5cf6": "bg-[#8b5cf6]/8",
  "#ec4899": "bg-[#ec4899]/8",
  "#c8a951": "bg-[#c8a951]/10",
};

const statCards = [
  { label: "Total Stock", value: `${totalStock.toLocaleString()} MT`, icon: Package, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
  { label: "Distributed", value: `${totalDistributed.toLocaleString()} MT`, icon: Truck, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
  { label: "Distribution Points", value: tcbDistributionPoints.length, icon: MapPin, color: "#8b5cf6", lightBg: "bg-[#8b5cf6]/8" },
  { label: "Active Events", value: tcbDistributionEvents.filter((e) => e.status === "Active").length, icon: Calendar, color: "#ec4899", lightBg: "bg-[#ec4899]/8" },
  { label: "Families Served", value: totalFamiliesServed.toLocaleString(), icon: Users, color: "#c8a951", lightBg: "bg-[#c8a951]/10" },
];

export default function TCBManagementPage() {
  const t = useTranslation("tcb");
  const tc = useTranslation("common");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-1/4 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative flex items-center gap-4">
          <div className="rounded-2xl bg-white/15 p-3">
            <Package className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {t("title", "TCB Management")}
            </h1>
            <p className="text-white/70 mt-1">
              {t("subtitle", "Trading Corporation of Bangladesh - Distribution Overview")}
            </p>
          </div>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Stock Levels by Item
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={barChartData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Bar dataKey="Allocated" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Distributed" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Distribution Point Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={pieStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Live Distribution Events */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4">
          Live Distribution Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tcbDistributionEvents.map((event) => {
            const total = event.familiesServed + event.remaining;
            const progress = total > 0 ? (event.familiesServed / total) * 100 : 0;
            const isActive = event.status === "Active";

            return (
              <Card
                key={event.id}
                className="rounded-2xl border-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-400 overflow-hidden"
              >
                <div
                  className="h-1"
                  style={{
                    background:
                      event.status === "Completed"
                        ? "#14b8a6"
                        : event.status === "Finishing"
                        ? "#f59e0b"
                        : "#3b82f6",
                  }}
                />
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-gray-500" />
                      <span className="font-mono text-sm font-semibold">
                        {event.truckId}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isActive && (
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                        </span>
                      )}
                      <Badge className={`rounded-full ${statusColors[event.status] || "bg-gray-100 text-gray-800"}`}>
                        {event.status}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    <MapPin className="h-3.5 w-3.5 inline mr-1" />
                    {event.location}
                  </p>
                  <p className="text-xs text-gray-400 mb-3">{event.startTime}</p>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">
                        {event.familiesServed} / {total} families
                      </span>
                      <span className="font-semibold">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-2.5 rounded-full transition-all duration-500"
                        style={{
                          width: `${progress}%`,
                          background:
                            progress === 100
                              ? "#14b8a6"
                              : progress > 80
                              ? "#f59e0b"
                              : "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Row 4: Distribution Points Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <MapPin className="h-5 w-5" />
            Distribution Points
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead>ID</TableHead>
                <TableHead>{t("location", "Location")}</TableHead>
                <TableHead>Rice (MT)</TableHead>
                <TableHead>Oil (MT)</TableHead>
                <TableHead>Sugar (MT)</TableHead>
                <TableHead>Lentils (MT)</TableHead>
                <TableHead>Onion (MT)</TableHead>
                <TableHead>{tc("status", "Status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tcbDistributionPoints.map((dp) => (
                <TableRow key={dp.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                  <TableCell className="font-mono text-sm">{dp.id}</TableCell>
                  <TableCell className="font-medium">{dp.location}</TableCell>
                  <TableCell>{dp.rice}</TableCell>
                  <TableCell>{dp.oil}</TableCell>
                  <TableCell>{dp.sugar}</TableCell>
                  <TableCell>{dp.lentils}</TableCell>
                  <TableCell>{dp.onion}</TableCell>
                  <TableCell>
                    <Badge className={`rounded-full ${statusColors[dp.status]}`}>{dp.status}</Badge>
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
