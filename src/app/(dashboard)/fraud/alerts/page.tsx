"use client";

import { useState, useMemo } from "react";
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
import { fraudAlerts } from "@/lib/mock-data";
import {
  Search,
  ShieldAlert,
  Eye,
  CheckCircle,
  XCircle,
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

// Generate 30 days of alert volume data
const alertVolumeData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 1, 5 + i);
  const dayStr = `${date.toLocaleString("en", { month: "short" })} ${date.getDate()}`;
  const base = 3 + Math.floor(Math.random() * 8);
  return { day: dayStr, alerts: base, critical: Math.floor(base * 0.2) };
});

const severityStyles: Record<string, string> = {
  high: "bg-orange-100 text-orange-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-blue-100 text-blue-800",
};

const severityDotColor: Record<string, string> = {
  high: "bg-orange-500",
  medium: "bg-yellow-500",
  low: "bg-blue-400",
};

const statusStyles: Record<string, string> = {
  open: "bg-red-100 text-red-800",
  investigating: "bg-blue-100 text-blue-800",
  resolved: "bg-green-100 text-green-800",
  dismissed: "bg-gray-100 text-gray-600",
};

const severityTabs = [
  { key: "All", label: "All", activeClass: "bg-[#1e3a5f] hover:bg-[#162d4a] text-white" },
  { key: "high", label: "High", activeClass: "bg-orange-600 hover:bg-orange-700 text-white" },
  { key: "medium", label: "Medium", activeClass: "bg-yellow-600 hover:bg-yellow-700 text-white" },
  { key: "low", label: "Low", activeClass: "bg-blue-600 hover:bg-blue-700 text-white" },
];

export default function FraudAlertsPage() {
  const t = useTranslation("common");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSeverity, setActiveSeverity] = useState("All");

  const filteredAlerts = useMemo(() => {
    return fraudAlerts.filter((alert) => {
      const matchesSearch =
        searchQuery === "" ||
        alert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.type_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.district_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.beneficiary_name_en.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = activeSeverity === "All" || alert.severity === activeSeverity;
      return matchesSearch && matchesSeverity;
    });
  }, [searchQuery, activeSeverity]);

  const severityCounts: Record<string, number> = {
    All: fraudAlerts.length,
    high: fraudAlerts.filter((a) => a.severity === "high").length,
    medium: fraudAlerts.filter((a) => a.severity === "medium").length,
    low: fraudAlerts.filter((a) => a.severity === "low").length,
  };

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
              <ShieldAlert className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Fraud Alerts</h1>
          <p className="text-white/70 mt-1">Review and manage all AI-detected fraud alerts and anomalies</p>
        </div>
      </div>

      {/* Row 1: Severity Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {severityTabs.map((tab) => {
          const isActive = activeSeverity === tab.key;
          return (
            <Button
              key={tab.key}
              variant={isActive ? "default" : "outline"}
              onClick={() => setActiveSeverity(tab.key)}
              className={`rounded-xl transition-all duration-200 ${isActive ? tab.activeClass : "hover:shadow-md"}`}
            >
              {tab.label}
              <Badge
                variant="secondary"
                className={`ml-2 text-xs rounded-full ${isActive ? "bg-white/20 text-white" : ""}`}
              >
                {severityCounts[tab.key]}
              </Badge>
            </Button>
          );
        })}
      </div>

      {/* Row 2: Alert Volume Chart */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <TrendingUp className="h-5 w-5" />
            Alert Volume (Last 30 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={alertVolumeData}>
              <defs>
                <linearGradient id="alertGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f42a41" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f42a41" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="critGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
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
                dataKey="alerts"
                stroke="#f42a41"
                strokeWidth={2.5}
                fill="url(#alertGrad)"
                name="Total Alerts"
              />
              <Area
                type="monotone"
                dataKey="critical"
                stroke="#ec4899"
                strokeWidth={2}
                fill="url(#critGrad)"
                name="Critical"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Row 3: Searchable Alerts Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-[#1e3a5f]">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              Alert Registry
            </div>
            <div className="relative w-[320px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search alerts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 rounded-xl border-gray-200 bg-gray-50/80"
              />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                  <TableHead className="font-semibold text-[#1e3a5f] w-8"></TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Alert ID</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Type</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Beneficiary</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">District</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Severity</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">AI Confidence</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Date</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Status</TableHead>
                  <TableHead className="font-semibold text-[#1e3a5f]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlerts.map((alert) => (
                  <TableRow key={alert.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    {/* Severity dot */}
                    <TableCell className="pr-0">
                      <div className={`w-2.5 h-2.5 rounded-full ${severityDotColor[alert.severity]}`} />
                    </TableCell>
                    <TableCell className="font-mono text-sm text-gray-700">{alert.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm text-gray-900">{alert.type_en}</p>
                        <p className="text-xs text-gray-400 max-w-[200px] truncate">
                          {alert.description_en}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm text-gray-900">{alert.beneficiary_name_en}</p>
                        <p className="text-xs text-gray-400">{alert.beneficiary_id}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">{alert.district_en}</TableCell>
                    <TableCell>
                      <Badge className={`rounded-full ${severityStyles[alert.severity]}`}>
                        {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-14 h-2 bg-gray-100 rounded-full">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${alert.ai_confidence}%`,
                              backgroundColor: alert.ai_confidence >= 90 ? "#f42a41" : alert.ai_confidence >= 80 ? "#f59e0b" : "#3b82f6",
                            }}
                          />
                        </div>
                        <span
                          className={`text-xs font-bold ${
                            alert.ai_confidence >= 90
                              ? "text-red-600"
                              : alert.ai_confidence >= 80
                                ? "text-orange-600"
                                : "text-blue-600"
                          }`}
                        >
                          {alert.ai_confidence}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {alert.detected_date}
                    </TableCell>
                    <TableCell>
                      <Badge className={`rounded-full ${statusStyles[alert.status]}`}>
                        {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 rounded-xl"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Investigate
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-green-600 hover:text-green-800 hover:bg-green-50 px-2 rounded-xl"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Resolve
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 px-2 rounded-xl"
                        >
                          <XCircle className="h-3 w-3 mr-1" />
                          Dismiss
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredAlerts.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No alerts found matching your criteria.
            </div>
          )}

          {/* Summary Footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t text-sm text-gray-500">
            <span>Showing {filteredAlerts.length} of {fraudAlerts.length} alerts</span>
            <span>
              Total amount at risk:{" "}
              <strong className="text-red-600">
                {"\u09F3"}{filteredAlerts.reduce((s, a) => s + a.amount_involved, 0).toLocaleString()}
              </strong>
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
