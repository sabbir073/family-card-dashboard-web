"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { systemSettings } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  RadialBarChart, RadialBar, LineChart, Line,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import {
  Server, Clock, Database, HardDrive, Shield, Settings, Bell,
  Link2, Globe, Lock, Mail, MessageSquare, Smartphone, Pencil,
  CheckCircle, Activity,
} from "lucide-react";

// ── Mock data ────────────────────────────────────────────────────────────────

const systemResources = [
  { name: "CPU", value: 42, fill: "#3b82f6" },
  { name: "Memory", value: 68, fill: "#8b5cf6" },
  { name: "Disk", value: 55, fill: "#ec4899" },
  { name: "Network", value: 31, fill: "#14b8a6" },
];

const apiResponseTimes = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, "0")}:00`,
  avgMs: Math.floor(Math.random() * 150 + 50),
  p95Ms: Math.floor(Math.random() * 300 + 120),
}));

const systemEvents = [
  { time: "03:05 AM", event: "Scheduled database backup completed", type: "backup", color: "bg-emerald-500" },
  { time: "02:30 AM", event: "SSL certificate auto-renewed", type: "security", color: "bg-blue-500" },
  { time: "Yesterday 11:00 PM", event: "System update v2.0.4-beta deployed", type: "deployment", color: "bg-purple-500" },
  { time: "Yesterday 06:15 PM", event: "FVS threshold updated from 60 to 55", type: "config", color: "bg-amber-500" },
  { time: "Yesterday 04:00 AM", event: "Scheduled database backup completed", type: "backup", color: "bg-emerald-500" },
];

// ── Toggle switch ───────────────────────────────────────────────────────────

function ToggleSwitch({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
        enabled ? "bg-[#006a4e]" : "bg-gray-300"
      }`}
    >
      <span
        className="inline-block h-5 w-5 rounded-full bg-white shadow-md transition-transform"
        style={{ transform: `translateX(${enabled ? "22px" : "2px"})`, marginTop: "2px" }}
      />
    </div>
  );
}

// ── Setting row ─────────────────────────────────────────────────────────────

function SettingRow({
  label,
  value,
  editable = false,
}: {
  label: string;
  value: string | React.ReactNode;
  editable?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-gray-100 last:border-0 group">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-900">{value}</span>
        {editable && (
          <button className="rounded-xl p-1.5 text-gray-400 transition hover:bg-[#1e3a5f]/10 hover:text-[#1e3a5f] opacity-0 group-hover:opacity-100">
            <Pencil className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function SystemSettingsPage() {
  const t = useTranslation("admin");
  const tc = useTranslation("common");
  const s = systemSettings;

  const healthCards = [
    { label: t("version", "System Version"), value: s.version, icon: Server, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
    { label: t("uptime", "Uptime"), value: s.uptime, icon: Clock, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
    { label: t("databaseStatus", "Database Status"), value: "Connected", icon: Database, color: "#7c3aed", lightBg: "bg-[#7c3aed]/8" },
    { label: t("lastBackup", "Last Backup"), value: s.lastBackup, icon: HardDrive, color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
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
              <Settings className="h-5 w-5" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm rounded-full">
              Administration
            </Badge>
          </div>
          <h1 className="text-2xl font-bold">{t("settings", "System Settings")}</h1>
          <p className="text-white/70 mt-1">{t("generalSettings", "System configuration, health monitoring, and integrations")}</p>
        </div>
      </div>

      {/* Row 1: Health Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {healthCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}88)` }} />
              <CardContent className="p-6 pt-7">
                <div className="flex items-start justify-between mb-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" style={{ color: card.color }} />
                  </div>
                  <span className="relative flex h-3 w-3 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-500">{card.label}</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{card.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Row 2: System Metrics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f] text-base">
              <Server className="h-5 w-5" />
              {t("systemResources", "System Resource Usage")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="25%"
                  outerRadius="90%"
                  barSize={18}
                  data={systemResources}
                  startAngle={180}
                  endAngle={-180}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    background={{ fill: "#f3f4f6" }}
                    label={{
                      position: "insideStart",
                      fill: "#fff",
                      fontSize: 11,
                      fontWeight: 600,
                      formatter: (val) => `${val}%`,
                    }}
                  />
                  <Legend
                    iconSize={10}
                    layout="vertical"
                    verticalAlign="middle"
                    align="right"
                    wrapperStyle={{ paddingLeft: "16px" }}
                    formatter={(value: string, entry: { payload?: { value?: number } }) => (
                      <span className="text-sm text-gray-700">
                        {value} <span className="font-semibold">{entry?.payload?.value ?? 0}%</span>
                      </span>
                    )}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                    formatter={(value) => [`${value}%`, "Usage"]}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-[#1e3a5f] text-base">
              <Activity className="h-5 w-5" />
              {t("apiResponseTimes", "API Response Times (24h)")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={apiResponseTimes}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "#9ca3af" }} interval={3} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} unit="ms" axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "8px" }} />
                  <Line type="monotone" dataKey="avgMs" name="Avg Response" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  <Line type="monotone" dataKey="p95Ms" name="P95 Response" stroke="#ec4899" strokeWidth={2} strokeDasharray="5 5" dot={false} activeDot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Configuration Tabs */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Settings className="h-5 w-5" />
            {t("configuration", "Configuration")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="mb-4 w-full justify-start gap-1 rounded-2xl bg-gray-100/80 p-1.5">
              <TabsTrigger value="general" className="rounded-xl px-4">
                <Globe className="mr-1.5 h-4 w-4" />
                General
              </TabsTrigger>
              <TabsTrigger value="security" className="rounded-xl px-4">
                <Lock className="mr-1.5 h-4 w-4" />
                Security
              </TabsTrigger>
              <TabsTrigger value="integration" className="rounded-xl px-4">
                <Link2 className="mr-1.5 h-4 w-4" />
                Integrations
              </TabsTrigger>
              <TabsTrigger value="notifications" className="rounded-xl px-4">
                <Bell className="mr-1.5 h-4 w-4" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: General */}
            <TabsContent value="general">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6">
                <SettingRow label="Application Name" value="Family Card 2.0" editable />
                <SettingRow label="Logo" value={<span className="text-xs text-gray-500">fc-logo-2026.svg</span>} editable />
                <SettingRow
                  label="Primary Color"
                  value={
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-5 w-5 rounded-lg bg-[#1e3a5f] border border-gray-200 shadow-sm" />
                      <span className="font-mono text-xs">#1e3a5f</span>
                    </div>
                  }
                  editable
                />
                <SettingRow label="Timezone" value="Asia/Dhaka (UTC+6)" editable />
                <SettingRow label="Default Language" value="Bangla (bn)" editable />
                <SettingRow label="Payment Day" value={`${s.paymentSchedule.day}th of each month`} editable />
                <SettingRow label="Payment Frequency" value={s.paymentSchedule.frequency} />
                <SettingRow label="Cutoff Day" value={`${s.paymentSchedule.cutoffDay}th of each month`} editable />
              </div>
            </TabsContent>

            {/* Tab 2: Security */}
            <TabsContent value="security">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6">
                <SettingRow
                  label="Password Policy"
                  value={<Badge className="bg-emerald-100 text-emerald-800 text-xs rounded-full">Strong (12+ chars, mixed)</Badge>}
                />
                <SettingRow label="Session Timeout" value="30 minutes" editable />
                <SettingRow
                  label="Multi-Factor Auth (MFA)"
                  value={
                    <div className="flex items-center gap-2">
                      <ToggleSwitch enabled={true} />
                      <span className="text-xs text-emerald-600 font-medium">Enabled</span>
                    </div>
                  }
                />
                <SettingRow label="Max Login Attempts" value="5 attempts" editable />
                <SettingRow label="Lockout Duration" value="15 minutes" editable />
                <SettingRow
                  label="IP Whitelist"
                  value={<Badge variant="outline" className="text-xs rounded-full">3 IPs configured</Badge>}
                  editable
                />
                <SettingRow
                  label="SSL/TLS"
                  value={
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="text-xs text-emerald-600">TLS 1.3</span>
                    </div>
                  }
                />
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Score Thresholds</h4>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="rounded-xl border border-gray-100 bg-white p-4">
                      <p className="text-xs font-semibold text-gray-600 mb-2">FVS (Family Vulnerability Score)</p>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 rounded-xl bg-emerald-50 text-xs">
                          <span>Eligible</span>
                          <span className="font-bold text-emerald-700">&ge; {s.fvsThresholds.eligible}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-amber-50 text-xs">
                          <span>Warning</span>
                          <span className="font-bold text-amber-700">&ge; {s.fvsThresholds.warning}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-red-50 text-xs">
                          <span>Critical</span>
                          <span className="font-bold text-red-700">&lt; {s.fvsThresholds.critical}</span>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-white p-4">
                      <p className="text-xs font-semibold text-gray-600 mb-2">FPS (Family Progress Score)</p>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 rounded-xl bg-emerald-50 text-xs">
                          <span>Graduated</span>
                          <span className="font-bold text-emerald-700">&ge; {s.fpsThresholds.graduated}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-blue-50 text-xs">
                          <span>Improving</span>
                          <span className="font-bold text-blue-700">&ge; {s.fpsThresholds.improving}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-amber-50 text-xs">
                          <span>Stable</span>
                          <span className="font-bold text-amber-700">&ge; {s.fpsThresholds.stable}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-xl bg-red-50 text-xs">
                          <span>Declining</span>
                          <span className="font-bold text-red-700">&lt; {s.fpsThresholds.declining}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Tab 3: Integrations */}
            <TabsContent value="integration">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 space-y-4">
                {[
                  { name: "Supabase", desc: "Database & Auth Backend", icon: Database, iconBg: "bg-emerald-100", iconColor: "text-emerald-700", badge: "Connected" },
                  { name: "SMS Gateway", desc: "BulkSMS BD - OTP & Notifications", icon: MessageSquare, iconBg: "bg-blue-100", iconColor: "text-blue-700", badge: "Active" },
                  { name: "Email Service", desc: "SMTP via Gov Mail Server", icon: Mail, iconBg: "bg-purple-100", iconColor: "text-purple-700", badge: "Active" },
                  { name: "MFS Providers", desc: "bKash, Nagad, Rocket - Payment Disbursement", icon: Smartphone, iconBg: "bg-amber-100", iconColor: "text-amber-700", badge: "3 Active" },
                ].map((item) => (
                  <div key={item.name} className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-gray-300">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className={`h-6 w-6 ${item.iconColor}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </span>
                      <Badge className="bg-emerald-100 text-emerald-800 text-xs rounded-full">{item.badge}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Tab 4: Notifications */}
            <TabsContent value="notifications">
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 space-y-4">
                {[
                  { name: "Email Alerts", desc: "Send email notifications for critical events", icon: Mail, iconBg: "bg-blue-100", iconColor: "text-blue-700", enabled: s.notifications.email },
                  { name: "SMS Alerts", desc: "Send SMS notifications for OTP and urgent alerts", icon: MessageSquare, iconBg: "bg-emerald-100", iconColor: "text-emerald-700", enabled: s.notifications.sms },
                  { name: "Push Notifications", desc: "Browser and mobile push notifications", icon: Bell, iconBg: "bg-purple-100", iconColor: "text-purple-700", enabled: s.notifications.push },
                ].map((item) => (
                  <div key={item.name} className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className={`h-6 w-6 ${item.iconColor}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                    <ToggleSwitch enabled={item.enabled} />
                  </div>
                ))}

                <div className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-6 w-6 text-amber-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">SLA Warning</p>
                      <p className="text-xs text-gray-500">Alert before SLA breach</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-sm font-semibold rounded-full px-3">
                    {s.notifications.slaWarningHours}h before
                  </Badge>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Row 4: Recent System Events */}
      <Card className="overflow-hidden rounded-2xl border-0 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Activity className="h-5 w-5" />
            {t("systemEvents", "Recent System Events")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative space-y-0">
            {systemEvents.map((item, idx) => (
              <div key={idx} className="group relative flex gap-4 pb-6 last:pb-0">
                {idx < systemEvents.length - 1 && (
                  <div className="absolute left-[13px] top-7 h-full w-0.5 bg-gray-200" />
                )}
                <div
                  className={`relative z-10 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl shadow-md ${item.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
                <div className="flex-1 rounded-xl p-3 -ml-1 group-hover:bg-gray-50 transition-colors duration-300">
                  <p className="text-sm font-semibold text-gray-900">{item.event}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
