"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { disasters } from "@/lib/mock-data";
import {
  MapPin, Users, Home, Truck, Shield, HeartPulse,
} from "lucide-react";

// Build zone data from disasters
const zones = disasters.flatMap((d) =>
  d.affected_districts.map((district, idx) => ({
    id: `${d.id}-Z${String(idx + 1).padStart(2, "0")}`,
    district: district.name_en,
    type: d.type_en,
    severity: d.alert_level === "critical" ? "Critical" : d.alert_level === "high" ? "High" : d.alert_level === "moderate" ? "Moderate" : "Low",
    affectedFamilies: Math.round(d.affected_families / d.affected_districts.length),
    status: d.status.charAt(0).toUpperCase() + d.status.slice(1),
    disasterName: d.name_en,
    shelters: Math.round(d.shelters_opened / d.affected_districts.length),
    evacuated: Math.round(d.evacuated / d.affected_districts.length),
    reliefAmount: Math.round(d.relief_distributed_amount / d.affected_districts.length),
  }))
);

const severityColors: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-orange-100 text-orange-800",
  Moderate: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const statusColors: Record<string, string> = {
  Active: "bg-red-100 text-red-800",
  Monitoring: "bg-yellow-100 text-yellow-800",
  Recovery: "bg-blue-100 text-blue-800",
  Closed: "bg-gray-100 text-gray-800",
};

// Resource allocation summary
const resourceSummary = [
  { label: "Shelters Opened", value: disasters.reduce((s, d) => s + d.shelters_opened, 0), icon: Home, color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
  { label: "People Evacuated", value: disasters.reduce((s, d) => s + d.evacuated, 0), icon: Users, color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
  { label: "Response Teams", value: disasters.reduce((s, d) => s + d.response_teams, 0), icon: Shield, color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
  { label: "Relief Distributed", value: disasters.reduce((s, d) => s + d.relief_distributed_amount, 0), icon: Truck, color: "#dc2626", lightBg: "bg-red-500/8", isCurrency: true },
];

// Relief distribution progress per disaster
const reliefProgress = disasters
  .filter((d) => d.status !== "closed")
  .map((d) => {
    const totalNeeded = d.affected_families * 5000; // estimate 5000 BDT per family
    const distributed = d.relief_distributed_amount;
    const pct = Math.min(Math.round((distributed / totalNeeded) * 100), 100);
    return {
      name: d.name_en,
      type: d.type_en,
      distributed,
      totalNeeded,
      percentage: pct,
      familiesServed: Math.round((distributed / 5000)),
      totalFamilies: d.affected_families,
    };
  });

export default function DisasterZonesPage() {
  const t = useTranslation("common");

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
              <MapPin className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Affected Zones</h1>
          <p className="text-white/70 mt-1">View disaster-affected zones, resource allocation, and relief distribution progress</p>
        </div>
      </div>

      {/* Resource Allocation Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {resourceSummary.map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.label}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}88)` }} />
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-2xl ${item.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComp className="h-5 w-5" style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="text-xl font-bold text-gray-900">
                      {item.isCurrency
                        ? `${(item.value / 10000000).toFixed(1)} Cr`
                        : item.value.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map Placeholder */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#1e3a5f]" />
            Affected Areas Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72 bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center relative overflow-hidden">
            <MapPin className="h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-400 font-medium">Interactive Disaster Zone Map</p>
            <p className="text-xs text-gray-400 mt-1">
              Real-time visualization of affected areas with resource deployment overlay
            </p>

            {/* Simulated zone indicators */}
            <div className="absolute top-4 right-4 bg-white/90 rounded-2xl p-3 shadow-sm">
              <p className="text-xs font-semibold text-gray-600 mb-2">Legend</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-xs text-gray-500">Critical Zone</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-xs text-gray-500">High Impact</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-xs text-gray-500">Moderate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-gray-500">Recovery</span>
                </div>
              </div>
            </div>

            {/* Simulated map dots */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[20%] left-[60%] w-4 h-4 rounded-full bg-red-400/50 animate-pulse" />
              <div className="absolute top-[35%] left-[70%] w-3 h-3 rounded-full bg-red-400/50 animate-pulse" />
              <div className="absolute top-[45%] left-[55%] w-5 h-5 rounded-full bg-orange-400/40 animate-pulse" />
              <div className="absolute top-[60%] left-[40%] w-3 h-3 rounded-full bg-yellow-400/50 animate-pulse" />
              <div className="absolute top-[25%] left-[35%] w-4 h-4 rounded-full bg-orange-400/40 animate-pulse" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Zones Table */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#1e3a5f]" />
            Zones Detail ({zones.length} zones across {disasters.length} disasters)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead>Zone ID</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Disaster</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead className="text-right">Affected Families</TableHead>
                <TableHead className="text-right">Shelters</TableHead>
                <TableHead>{t("status", "Status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {zones.map((zone) => (
                <TableRow key={zone.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                  <TableCell className="font-mono text-sm">{zone.id}</TableCell>
                  <TableCell className="font-medium">{zone.district}</TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{zone.disasterName}</span>
                  </TableCell>
                  <TableCell>{zone.type}</TableCell>
                  <TableCell>
                    <Badge className={`rounded-full ${severityColors[zone.severity]}`}>{zone.severity}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {zone.affectedFamilies.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">{zone.shelters}</TableCell>
                  <TableCell>
                    <Badge className={`rounded-full ${statusColors[zone.status]}`}>{zone.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Relief Distribution Progress */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HeartPulse className="h-5 w-5 text-[#006a4e]" />
            Relief Distribution Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {reliefProgress.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-[#1e3a5f]">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      {(item.distributed / 10000000).toFixed(1)} Cr / {(item.totalNeeded / 10000000).toFixed(1)} Cr BDT
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.familiesServed.toLocaleString()} / {item.totalFamilies.toLocaleString()} families served
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 relative">
                  <div
                    className={`h-4 rounded-full transition-all ${
                      item.percentage >= 70
                        ? "bg-[#006a4e]"
                        : item.percentage >= 40
                        ? "bg-[#c8a951]"
                        : "bg-[#f42a41]"
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white mix-blend-difference">
                    {item.percentage}%
                  </span>
                </div>
              </div>
            ))}
            {reliefProgress.length === 0 && (
              <p className="text-center text-gray-500 py-4">No active relief operations at this time.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
