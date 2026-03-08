"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { fieldOfficerTasks } from "@/lib/mock-data";

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-blue-100 text-blue-800",
};

const typeColors: Record<string, string> = {
  "New Registration": "bg-blue-100 text-blue-800",
  "Re-verification": "bg-purple-100 text-purple-800",
  "Spot Check": "bg-orange-100 text-orange-800",
};

const statusColors: Record<string, string> = {
  Assigned: "bg-blue-100 text-blue-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Completed: "bg-green-100 text-green-800",
};

export default function TaskQueuePage() {
  const t = useTranslation("fieldOfficer");
  const tc = useTranslation("common");

  const [priorityFilter, setPriorityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = fieldOfficerTasks.filter((task) => {
    if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
    if (typeFilter !== "all" && task.type !== typeFilter) return false;
    if (statusFilter !== "all" && task.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("myTasks", "Task Queue")}</h1>
        <p className="text-gray-500">{filtered.length} tasks</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select className="h-10 rounded-md border border-gray-300 px-3 text-sm" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="all">Priority - All</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select className="h-10 rounded-md border border-gray-300 px-3 text-sm" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">{tc("type")} - All</option>
          <option value="New Registration">New Registration</option>
          <option value="Re-verification">Re-verification</option>
          <option value="Spot Check">Spot Check</option>
        </select>
        <select className="h-10 rounded-md border border-gray-300 px-3 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">{tc("status")} - All</option>
          <option value="Assigned">Assigned</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Household</TableHead>
                <TableHead>{tc("address")}</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>{tc("type")}</TableHead>
                <TableHead>{tc("status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.household}</TableCell>
                  <TableCell className="text-sm text-gray-500">{task.address}</TableCell>
                  <TableCell><Badge className={priorityColors[task.priority]}>{task.priority}</Badge></TableCell>
                  <TableCell><Badge className={typeColors[task.type]}>{task.type}</Badge></TableCell>
                  <TableCell><Badge className={statusColors[task.status]}>{task.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
