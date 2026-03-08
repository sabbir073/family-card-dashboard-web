"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { activeDisasters, disasters } from "@/lib/mock-data";
import {
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle, CloudRain, Wind, Siren, Radio,
  MapPin, Users, Calendar, ChevronDown, ChevronUp,
  ShieldAlert, Eye as EyeIcon,
} from "lucide-react";

const severityConfig: Record<string, {
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  icon: typeof AlertTriangle;
  label: string;
}> = {
  Emergency: {
    color: "#f42a41",
    bgColor: "bg-red-50",
    borderColor: "border-red-400",
    textColor: "text-red-700",
    icon: Siren,
    label: "Emergency",
  },
  Warning: {
    color: "#f59e0b",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-400",
    textColor: "text-orange-700",
    icon: AlertTriangle,
    label: "Warning",
  },
  Watch: {
    color: "#3b82f6",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-400",
    textColor: "text-yellow-700",
    icon: EyeIcon,
    label: "Watch",
  },
  Monitoring: {
    color: "#3b82f6",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-400",
    textColor: "text-blue-700",
    icon: Radio,
    label: "Monitoring",
  },
};

const alertLevelMap: Record<string, string> = {
  critical: "Emergency",
  high: "Warning",
  moderate: "Watch",
  low: "Monitoring",
};

const typeIcons: Record<string, typeof CloudRain> = {
  Flood: CloudRain,
  Cyclone: Wind,
};

// Generate inline alert frequency data over 12 weeks
const alertFrequencyData = [
  { week: "W1", Emergency: 0, Warning: 1, Watch: 2, Monitoring: 3 },
  { week: "W2", Emergency: 0, Warning: 2, Watch: 1, Monitoring: 4 },
  { week: "W3", Emergency: 1, Warning: 1, Watch: 3, Monitoring: 2 },
  { week: "W4", Emergency: 0, Warning: 3, Watch: 2, Monitoring: 3 },
  { week: "W5", Emergency: 1, Warning: 2, Watch: 1, Monitoring: 5 },
  { week: "W6", Emergency: 2, Warning: 1, Watch: 2, Monitoring: 3 },
  { week: "W7", Emergency: 1, Warning: 2, Watch: 3, Monitoring: 2 },
  { week: "W8", Emergency: 0, Warning: 1, Watch: 2, Monitoring: 4 },
  { week: "W9", Emergency: 1, Warning: 3, Watch: 1, Monitoring: 3 },
  { week: "W10", Emergency: 2, Warning: 2, Watch: 2, Monitoring: 2 },
  { week: "W11", Emergency: 1, Warning: 1, Watch: 3, Monitoring: 3 },
  { week: "W12", Emergency: 1, Warning: 2, Watch: 2, Monitoring: 4 },
];

export default function DisasterAlertsPage() {
  const t = useTranslation("common");
  const [expandedAlerts, setExpandedAlerts] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    setExpandedAlerts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Build all alerts from both data sources
  const allAlerts = disasters.map((d) => {
    const severity = alertLevelMap[d.alert_level] || "Watch";
    return {
      id: d.id,
      name: d.name_en,
      type: d.type_en,
      severity,
      affectedDistricts: d.affected_districts.map((ad) => ad.name_en),
      date: d.start_date,
      endDate: d.end_date,
      familiesAffected: d.affected_families,
      peopleAffected: d.affected_people,
      status: d.status,
      description: d.description_en,
      shelters: d.shelters_opened,
      evacuated: d.evacuated,
      casualties: d.casualties,
      reliefAmount: d.relief_distributed_amount,
      responseTeams: d.response_teams,
    };
  });

  // Merge activeDisasters not already present
  const existingIds = new Set(allAlerts.map((a) => a.id));
  activeDisasters.forEach((ad) => {
    if (!existingIds.has(ad.id)) {
      allAlerts.push({
        id: ad.id,
        name: ad.name,
        type: ad.type,
        severity: ad.level === "Emergency" ? "Emergency" : ad.level === "Warning" ? "Warning" : "Watch",
        affectedDistricts: ad.affectedDistricts,
        date: ad.date,
        endDate: null,
        familiesAffected: ad.familiesAffected,
        peopleAffected: ad.familiesAffected * 4,
        status: ad.status.toLowerCase() as "active" | "monitoring" | "recovery" | "closed",
        description: "",
        shelters: 0,
        evacuated: 0,
        casualties: 0,
        reliefAmount: 0,
        responseTeams: 0,
      });
    }
  });

  // Sort by severity
  const severityOrder: Record<string, number> = { Emergency: 0, Warning: 1, Watch: 2, Monitoring: 3 };
  allAlerts.sort((a, b) => (severityOrder[a.severity] ?? 4) - (severityOrder[b.severity] ?? 4));

  // Counts per severity
  const emergencyCount = allAlerts.filter((a) => a.severity === "Emergency").length;
  const warningCount = allAlerts.filter((a) => a.severity === "Warning").length;
  const watchCount = allAlerts.filter((a) => a.severity === "Watch").length;
  const monitoringCount = allAlerts.filter((a) => a.severity === "Monitoring").length;

  const overviewCards = [
    { ...severityConfig.Emergency, count: emergencyCount, cardColor: "#dc2626", lightBg: "bg-red-500/8" },
    { ...severityConfig.Warning, count: warningCount, cardColor: "#b8941f", lightBg: "bg-[#c8a951]/10" },
    { ...severityConfig.Watch, count: watchCount, cardColor: "#7c3aed", lightBg: "bg-[#7c3aed]/8" },
    { ...severityConfig.Monitoring, count: monitoringCount, cardColor: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
  ];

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
              <ShieldAlert className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Disaster Alerts</h1>
          <p className="text-white/70 mt-1">
            Real-time monitoring of disaster alerts sorted by severity
          </p>
        </div>
      </div>

      {/* Row 1: Alert Severity Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {overviewCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${card.cardColor}, ${card.cardColor}88)` }} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {card.label}
                    </p>
                    <p className="text-3xl font-bold mt-1 text-gray-900">
                      {card.count}
                    </p>
                  </div>
                  <div className={`h-12 w-12 rounded-2xl ${card.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" style={{ color: card.cardColor }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: AreaChart - Alert frequency over time */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
            <ShieldAlert className="h-5 w-5" />
            Alert Frequency Over 12 Weeks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={alertFrequencyData}>
              <defs>
                <linearGradient id="gradEmergency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f42a41" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f42a41" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradWarning" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradWatch" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradMonitoring" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="Emergency" stroke="#f42a41" fill="url(#gradEmergency)" strokeWidth={2} />
              <Area type="monotone" dataKey="Warning" stroke="#f59e0b" fill="url(#gradWarning)" strokeWidth={2} />
              <Area type="monotone" dataKey="Watch" stroke="#eab308" fill="url(#gradWatch)" strokeWidth={2} />
              <Area type="monotone" dataKey="Monitoring" stroke="#3b82f6" fill="url(#gradMonitoring)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Row 3: Alert Cards sorted by severity */}
      <div>
        <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          All Alerts ({allAlerts.length})
        </h2>
        <div className="space-y-4">
          {allAlerts.map((alert) => {
            const config = severityConfig[alert.severity] || severityConfig.Monitoring;
            const TypeIcon = typeIcons[alert.type] || AlertTriangle;
            const SeverityIcon = config.icon;
            const isExpanded = expandedAlerts.has(alert.id);
            const isActive = alert.status === "active" || alert.status === "monitoring";

            return (
              <Card
                key={alert.id}
                className={`rounded-2xl shadow-lg border-0 overflow-hidden transition-all duration-500 hover:shadow-2xl ${
                  !isActive ? "opacity-75" : ""
                }`}
                style={{ borderLeft: `5px solid ${config.color}` }}
              >
                {/* Header bar */}
                <div
                  className={`${config.bgColor} px-5 py-3 flex items-center justify-between cursor-pointer`}
                  onClick={() => toggleExpanded(alert.id)}
                >
                  <div className="flex items-center gap-3">
                    <SeverityIcon className="h-5 w-5" style={{ color: config.color }} />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className={`font-semibold ${config.textColor}`}>
                          {alert.name}
                        </h3>
                        {isActive && (
                          <span className="relative flex h-2 w-2">
                            <span
                              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                              style={{ backgroundColor: config.color }}
                            />
                            <span
                              className="relative inline-flex rounded-full h-2 w-2"
                              style={{ backgroundColor: config.color }}
                            />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <TypeIcon className="h-3 w-3" /> {alert.type}
                        </span>
                        <span>{alert.date}</span>
                        <Badge className={`rounded-full text-[10px] px-1.5 py-0 ${
                          alert.status === "active"
                            ? "bg-red-100 text-red-700"
                            : alert.status === "monitoring"
                            ? "bg-yellow-100 text-yellow-700"
                            : alert.status === "recovery"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-bold" style={{ color: config.color }}>
                        {alert.familiesAffected.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-gray-400">families affected</p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>

                {/* Expandable details */}
                {isExpanded && (
                  <CardContent className="p-5 animate-in fade-in duration-300">
                    {alert.description && (
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {alert.description}
                      </p>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-2xl p-3">
                        <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span className="text-xs">Affected Districts</span>
                        </div>
                        <p className="text-sm font-semibold">{alert.affectedDistricts.length}</p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-3">
                        <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                          <Users className="h-3.5 w-3.5" />
                          <span className="text-xs">People Affected</span>
                        </div>
                        <p className="text-sm font-semibold">{alert.peopleAffected.toLocaleString()}</p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-3">
                        <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span className="text-xs">Duration</span>
                        </div>
                        <p className="text-sm font-semibold">
                          {alert.endDate ? `${alert.date} - ${alert.endDate}` : "Ongoing"}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-3">
                        <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span className="text-xs">Response Teams</span>
                        </div>
                        <p className="text-sm font-semibold">
                          {alert.responseTeams > 0 ? alert.responseTeams : "N/A"}
                        </p>
                      </div>
                    </div>

                    {/* District tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {alert.affectedDistricts.map((district) => (
                        <span
                          key={district}
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor}`}
                        >
                          {district}
                        </span>
                      ))}
                    </div>

                    {/* Relief stats */}
                    {alert.reliefAmount > 0 && (
                      <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                        <div>
                          <p className="text-xs text-gray-400">Relief Disbursed</p>
                          <p className="text-sm font-bold text-[#006a4e]">
                            {(alert.reliefAmount / 10000000).toFixed(1)} Cr BDT
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Shelters Opened</p>
                          <p className="text-sm font-bold">{alert.shelters.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Evacuated</p>
                          <p className="text-sm font-bold">{alert.evacuated.toLocaleString()}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
