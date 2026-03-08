"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { recentFraudAlerts } from "@/lib/mock-data";
import { ShieldAlert, MapPin, Copy, Search, UserCheck } from "lucide-react";

const severityColors: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-orange-100 text-orange-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const duplicateAlerts = [
  { id: "DUP-001", nid: "1990123456789", name1: "Mohammad Ali (Dhanmondi)", name2: "Md. Ali (Mirpur)", similarity: 94, status: "Unresolved" as const },
  { id: "DUP-002", nid: "1985234567890", name1: "Karim Hossain (Banani)", name2: "K. Hossain (Uttara)", similarity: 88, status: "Unresolved" as const },
  { id: "DUP-003", nid: "1978345678901", name1: "Nasreen Akter (Farmgate)", name2: "N. Akter (Tejgaon)", similarity: 76, status: "Resolved" as const },
];

const geoFenceViolations = [
  { id: "GEO-001", officer: "Jamal Ahmed", location: "23.8, 90.5", assignedArea: "Uttara", distance: "12.5 km", date: "2026-03-04", time: "14:30" },
  { id: "GEO-002", officer: "Kamal Hasan", location: "23.6, 90.2", assignedArea: "Keraniganj", distance: "8.2 km", date: "2026-03-03", time: "11:15" },
  { id: "GEO-003", officer: "Habib Rahman", location: "23.9, 90.6", assignedArea: "Mohammadpur", distance: "15.1 km", date: "2026-03-02", time: "09:45" },
];

const investigations = [
  { id: "INV-001", alert: "FA-001", assignedTo: "Ayesha Siddiq", status: "In Progress" as const, startDate: "2026-03-04", notes: "Cross-referencing NID database, waiting for EC verification" },
  { id: "INV-002", alert: "FA-002", assignedTo: "Habib Rahman", status: "In Progress" as const, startDate: "2026-03-03", notes: "Field visit scheduled for March 6" },
  { id: "INV-003", alert: "FA-005", assignedTo: "Ayesha Siddiq", status: "Closed" as const, startDate: "2026-03-02", notes: "False positive - officer was training new staff" },
  { id: "INV-004", alert: "FA-006", assignedTo: "Nusrat Jahan", status: "Pending" as const, startDate: "2026-03-01", notes: "Awaiting updated photo from beneficiary" },
];

export default function DistrictFraudPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");
  const [searchTerm, setSearchTerm] = useState("");

  const localAlerts = recentFraudAlerts.filter((a) => a.district === "Dhaka" || a.district === "Chittagong");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("fraudCases", "District Fraud Detection")}</h1>
        <p className="text-gray-500">Monitor and investigate fraud alerts in your district</p>
      </div>

      {/* Local Fraud Alerts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-red-500" />
              Local Fraud Alerts
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={tc("searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>{tc("type")}</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>{tc("details")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {localAlerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-mono text-sm">{alert.id}</TableCell>
                  <TableCell className="font-medium">{alert.type}</TableCell>
                  <TableCell><Badge className={severityColors[alert.severity]}>{alert.severity}</Badge></TableCell>
                  <TableCell>{alert.date}</TableCell>
                  <TableCell><Badge variant="outline">{alert.status}</Badge></TableCell>
                  <TableCell className="max-w-[200px] truncate text-sm text-gray-500">{alert.details}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Duplicate Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Copy className="h-5 w-5 text-orange-500" />
            Duplicate Detection Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>NID</TableHead>
                <TableHead>Record 1</TableHead>
                <TableHead>Record 2</TableHead>
                <TableHead>Similarity</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {duplicateAlerts.map((dup) => (
                <TableRow key={dup.id}>
                  <TableCell className="font-mono text-sm">{dup.id}</TableCell>
                  <TableCell className="font-mono text-sm">{dup.nid}</TableCell>
                  <TableCell>{dup.name1}</TableCell>
                  <TableCell>{dup.name2}</TableCell>
                  <TableCell>
                    <span className={`font-semibold ${dup.similarity >= 90 ? "text-red-600" : "text-orange-500"}`}>
                      {dup.similarity}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={dup.status === "Resolved" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}>
                      {dup.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      <UserCheck className="h-3 w-3 mr-1" />
                      Compare
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Geo-fence Violations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            Geo-fence Violations
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Officer</TableHead>
                <TableHead>GPS</TableHead>
                <TableHead>Assigned Area</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>{tc("time")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {geoFenceViolations.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-mono text-sm">{v.id}</TableCell>
                  <TableCell className="font-medium">{v.officer}</TableCell>
                  <TableCell className="font-mono text-xs">{v.location}</TableCell>
                  <TableCell>{v.assignedArea}</TableCell>
                  <TableCell className="text-red-600 font-semibold">{v.distance}</TableCell>
                  <TableCell>{v.date}</TableCell>
                  <TableCell>{v.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Investigation Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Investigation Tracking</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Alert Ref</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Started</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investigations.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-sm">{inv.id}</TableCell>
                  <TableCell className="font-mono text-sm">{inv.alert}</TableCell>
                  <TableCell className="font-medium">{inv.assignedTo}</TableCell>
                  <TableCell>
                    <Badge className={
                      inv.status === "Closed" ? "bg-green-100 text-green-800" :
                      inv.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                      "bg-yellow-100 text-yellow-800"
                    }>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{inv.startDate}</TableCell>
                  <TableCell className="max-w-[250px] truncate text-sm text-gray-500">{inv.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
