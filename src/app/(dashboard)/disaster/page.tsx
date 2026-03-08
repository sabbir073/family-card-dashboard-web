"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { activeDisasters, disasters } from "@/lib/mock-data";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle, CloudRain, Wind, Users, DollarSign,
  MapPin, Calendar, Shield, Eye, ChevronRight,
} from "lucide-react";
import Link from "next/link";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b", "#f42a41"];

const severityStripeColors: Record<string, string> = {
  critical: "#f42a41",
  high: "#f59e0b",
  moderate: "#3b82f6",
  low: "#14b8a6",
  Emergency: "#f42a41",
  Warning: "#f59e0b",
  Watch: "#3b82f6",
};

const levelColors: Record<string, string> = {
  critical: "bg-red-100 text-red-800",
  high: "bg-orange-100 text-orange-800",
  moderate: "bg-blue-100 text-blue-800",
  low: "bg-green-100 text-green-800",
  Emergency: "bg-red-100 text-red-800",
  Warning: "bg-orange-100 text-orange-800",
  Watch: "bg-blue-100 text-blue-800",
};

const statusBadgeColors: Record<string, string> = {
  active: "bg-red-100 text-red-800",
  monitoring: "bg-yellow-100 text-yellow-800",
  recovery: "bg-blue-100 text-blue-800",
  closed: "bg-gray-100 text-gray-800",
  Active: "bg-red-100 text-red-800",
  Monitoring: "bg-yellow-100 text-yellow-800",
};

const typeIcons: Record<string, typeof CloudRain> = {
  Flood: CloudRain,
  Cyclone: Wind,
};

// Combine data for stats
const allActiveDisasters = disasters.filter((d) => d.status === "active" || d.status === "monitoring");
const totalAffectedFamilies = allActiveDisasters.reduce((s, d) => s + d.affected_families, 0);
const totalRelief = allActiveDisasters.reduce((s, d) => s + d.relief_distributed_amount, 0);

// BarChart: affected families by disaster
const familiesBarData = disasters.map((d) => ({
  name: d.name_en.length > 20 ? d.name_en.substring(0, 20) + "..." : d.name_en,
  families: d.affected_families,
}));

// PieChart: disaster type distribution
const typeCountMap: Record<string, number> = {};
disasters.forEach((d) => {
  typeCountMap[d.type_en] = (typeCountMap[d.type_en] || 0) + 1;
});
const typePieData = Object.entries(typeCountMap).map(([name, value], i) => ({
  name,
  value,
  color: CHART_COLORS[i % CHART_COLORS.length],
}));

const statCards = [
  { label: "Active Disasters", value: allActiveDisasters.length, icon: AlertTriangle, color: "#dc2626", lightBg: "bg-red-500/8" },
  { label: "Affected Families", value: totalAffectedFamilies.toLocaleString(), icon: Users, color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
  { label: "Relief Disbursed", value: `${(totalRelief / 10000000).toFixed(0)} Cr BDT`, icon: DollarSign, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
];

export default function DisasterManagementPage() {
  const t = useTranslation("disaster");
  const tc = useTranslation("common");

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
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">
            {t("title", "Disaster Management")}
          </h1>
          <p className="text-white/70 mt-1">
            {t("subtitle", "Active disasters, affected populations, and relief coordination")}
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
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold mt-1 text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`h-12 w-12 rounded-2xl ${stat.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" style={{ color: stat.color }} />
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
              Affected Families by Disaster
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={familiesBarData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={120} />
                <Tooltip
                  formatter={(value) => [Number(value).toLocaleString(), "Families"]}
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                  }}
                />
                <Bar dataKey="families" radius={[0, 6, 6, 0]} name="Affected Families">
                  {familiesBarData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Disaster Type Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={typePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {typePieData.map((entry, index) => (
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
      </div>

      {/* Row 3: Active Disaster Cards */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Active Disaster Situations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {disasters.map((disaster) => {
            const Icon = typeIcons[disaster.type_en] || AlertTriangle;
            const stripeColor = severityStripeColors[disaster.alert_level] || "#3b82f6";
            const isActive = disaster.status === "active" || disaster.status === "monitoring";

            return (
              <Card
                key={disaster.id}
                className={`rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 border-0 overflow-hidden ${
                  !isActive ? "opacity-70" : ""
                }`}
                style={{ borderLeft: `5px solid ${stripeColor}` }}
              >
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-9 w-9 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center"
                        style={{ backgroundColor: `${stripeColor}15` }}
                      >
                        <Icon className="h-5 w-5" style={{ color: stripeColor }} />
                      </div>
                      <div>
                        <Badge className={`rounded-full ${levelColors[disaster.alert_level]}`}>
                          {disaster.alert_level.toUpperCase()}
                        </Badge>
                        <p className="text-xs text-gray-400 mt-0.5">{disaster.type_en}</p>
                      </div>
                    </div>
                    <Badge className={`rounded-full ${statusBadgeColors[disaster.status] || "bg-gray-100 text-gray-800"}`}>
                      {disaster.status.charAt(0).toUpperCase() + disaster.status.slice(1)}
                    </Badge>
                  </div>

                  {/* Name */}
                  <h3 className="font-semibold text-gray-800 mb-2">{disaster.name_en}</h3>

                  {/* Details */}
                  <div className="space-y-1.5 text-sm text-gray-500">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {disaster.affected_districts.map((d) => d.name_en).join(", ")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {disaster.start_date}
                      {disaster.end_date ? ` - ${disaster.end_date}` : " - Ongoing"}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      <span className="font-semibold text-gray-700">
                        {disaster.affected_families.toLocaleString()}
                      </span>{" "}
                      families affected
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5" />
                      {disaster.response_teams} response teams deployed
                    </p>
                  </div>

                  {/* Action */}
                  <div className="mt-4 pt-3 border-t">
                    <Link href={`/disaster/${disaster.id}`}>
                      <Button
                        variant="ghost"
                        className="w-full justify-between text-[#1e3a5f] hover:bg-[#1e3a5f]/5 rounded-xl"
                      >
                        <span className="flex items-center gap-1.5">
                          <Eye className="h-4 w-4" />
                          View Details
                        </span>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
