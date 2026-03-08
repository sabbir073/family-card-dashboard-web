"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { recentFraudAlerts, griScoreByDistrict } from "@/lib/mock-data";
import { ShieldAlert, Search, Filter } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const severityColors: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-orange-100 text-orange-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const statusColors: Record<string, string> = {
  Open: "bg-red-100 text-red-700",
  Investigating: "bg-yellow-100 text-yellow-700",
  Resolved: "bg-green-100 text-green-700",
};

export default function FraudAlertsPage() {
  const t = useTranslation("national");
  const tc = useTranslation("common");

  const [selectedAlert, setSelectedAlert] = useState<(typeof recentFraudAlerts)[0] | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [districtFilter, setDistrictFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAlerts = recentFraudAlerts.filter((alert) => {
    if (severityFilter !== "all" && alert.severity !== severityFilter) return false;
    if (districtFilter !== "all" && alert.district !== districtFilter) return false;
    if (statusFilter !== "all" && alert.status !== statusFilter) return false;
    if (searchTerm && !alert.type.toLowerCase().includes(searchTerm.toLowerCase()) && !alert.district.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const districts = [...new Set(recentFraudAlerts.map((a) => a.district))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("fraudAlertsSummary", "Fraud Alerts")}</h1>
        <p className="text-gray-500">{t("subtitle")}</p>
      </div>

      {/* GRI Score Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>GRI Score Distribution by District</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={griScoreByDistrict}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="district" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="score" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={tc("searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <select
              className="h-10 rounded-md border border-gray-300 px-3 text-sm"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="all">{tc("filter")} - Severity</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <select
              className="h-10 rounded-md border border-gray-300 px-3 text-sm"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
            >
              <option value="all">{tc("district")} - All</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <select
              className="h-10 rounded-md border border-gray-300 px-3 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">{tc("status")} - All</option>
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
            </select>
            <Button variant="outline" size="sm" onClick={() => { setSeverityFilter("all"); setDistrictFilter("all"); setStatusFilter("all"); setSearchTerm(""); }}>
              <Filter className="h-4 w-4 mr-1" />
              {tc("resetFilters")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>{tc("type")}</TableHead>
                <TableHead>{tc("district")}</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id} className="cursor-pointer" onClick={() => setSelectedAlert(alert)}>
                  <TableCell className="font-mono text-sm">{alert.id}</TableCell>
                  <TableCell className="font-medium">{alert.type}</TableCell>
                  <TableCell>{alert.district}</TableCell>
                  <TableCell>
                    <Badge className={severityColors[alert.severity]}>{alert.severity}</Badge>
                  </TableCell>
                  <TableCell>{alert.date}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[alert.status]}>{alert.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedAlert(alert); }}>
                      {tc("details")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alert Detail Dialog */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-red-500" />
              {selectedAlert?.type} - {selectedAlert?.id}
            </DialogTitle>
            <DialogDescription>{selectedAlert?.details}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">{tc("district")}</p>
                <p className="font-medium">{selectedAlert?.district}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Severity</p>
                <Badge className={severityColors[selectedAlert?.severity || "Low"]}>
                  {selectedAlert?.severity}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-500">{tc("date")}</p>
                <p className="font-medium">{selectedAlert?.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">{tc("status")}</p>
                <Badge className={statusColors[selectedAlert?.status || "Open"]}>
                  {selectedAlert?.status}
                </Badge>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">{tc("details")}</p>
              <p className="mt-1 text-sm bg-gray-50 p-3 rounded-lg">{selectedAlert?.details}</p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedAlert(null)}>{tc("close")}</Button>
              <Button>{t("drillDown", "Investigate")}</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
