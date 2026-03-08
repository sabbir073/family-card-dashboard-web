"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { grievanceList as grievances } from "@/lib/mock-data";
import { MessageSquare, Clock, AlertTriangle } from "lucide-react";

const statusColors: Record<string, string> = {
  Open: "bg-blue-100 text-blue-800",
  "In Progress": "bg-yellow-100 text-yellow-800",
  Overdue: "bg-red-100 text-red-800",
  Resolved: "bg-green-100 text-green-800",
};

function slaColor(remaining: number): string {
  if (remaining < 0) return "text-red-600 bg-red-50";
  if (remaining < 12) return "text-yellow-600 bg-yellow-50";
  return "text-green-600 bg-green-50";
}

function formatSla(remaining: number): string {
  if (remaining < 0) return `${Math.abs(remaining)}h overdue`;
  return `${remaining}h remaining`;
}

export default function GrievancesPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");

  const [selectedGrievance, setSelectedGrievance] = useState<(typeof grievances)[0] | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const categories = [...new Set(grievances.map((g) => g.category))];

  const filtered = grievances.filter((g) => {
    if (categoryFilter !== "all" && g.category !== categoryFilter) return false;
    if (statusFilter !== "all" && g.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("recentGrievances", "Grievances")}</h1>
        <p className="text-gray-500">{filtered.length} {tc("results")}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Total Open</p>
              <p className="text-xl font-bold">{grievances.filter((g) => g.status === "Open").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-yellow-500" />
            <div>
              <p className="text-xs text-gray-500">{tc("status", "In Progress")}</p>
              <p className="text-xl font-bold">{grievances.filter((g) => g.status === "In Progress").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-xs text-gray-500">Overdue</p>
              <p className="text-xl font-bold text-red-600">{grievances.filter((g) => g.status === "Overdue").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-xs text-gray-500">{tc("total")}</p>
              <p className="text-xl font-bold">{grievances.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select
          className="h-10 rounded-md border border-gray-300 px-3 text-sm"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">Category - All</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          className="h-10 rounded-md border border-gray-300 px-3 text-sm"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">{tc("status")} - All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      {/* Grievances Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket #</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Beneficiary</TableHead>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((g) => (
                <TableRow key={g.id} className="cursor-pointer" onClick={() => setSelectedGrievance(g)}>
                  <TableCell className="font-mono text-sm">{g.ticket}</TableCell>
                  <TableCell>{g.category}</TableCell>
                  <TableCell className="font-medium">{g.beneficiary}</TableCell>
                  <TableCell>{g.date}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${slaColor(g.slaRemaining)}`}>
                      {formatSla(g.slaRemaining)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[g.status]}>{g.status}</Badge>
                  </TableCell>
                  <TableCell>{g.assignedTo}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedGrievance(g); }}>
                      {tc("view")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Grievance Detail Dialog */}
      <Dialog open={!!selectedGrievance} onOpenChange={() => setSelectedGrievance(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedGrievance?.ticket} - {selectedGrievance?.category}</DialogTitle>
          </DialogHeader>
          {selectedGrievance && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Beneficiary</p>
                  <p className="font-medium">{selectedGrievance.beneficiary}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("status")}</p>
                  <Badge className={statusColors[selectedGrievance.status]}>{selectedGrievance.status}</Badge>
                </div>
                <div>
                  <p className="text-gray-500">{tc("date")}</p>
                  <p className="font-medium">{selectedGrievance.date}</p>
                </div>
                <div>
                  <p className="text-gray-500">SLA</p>
                  <p className={`font-semibold ${selectedGrievance.slaRemaining < 0 ? "text-red-600" : "text-green-600"}`}>
                    {formatSla(selectedGrievance.slaRemaining)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Assigned To</p>
                  <p className="font-medium">{selectedGrievance.assignedTo}</p>
                </div>
                <div>
                  <p className="text-gray-500">SLA Hours</p>
                  <p className="font-medium">{selectedGrievance.slaHours}h</p>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedGrievance(null)}>{tc("close")}</Button>
                <Button className="bg-[#1e3a5f]">Assign / Update</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
