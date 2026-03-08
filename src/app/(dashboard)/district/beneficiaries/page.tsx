"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { beneficiaryList as beneficiaries } from "@/lib/mock-data";
import { Search, Download, Eye } from "lucide-react";
import Link from "next/link";

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  Suspended: "bg-red-100 text-red-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Inactive: "bg-gray-100 text-gray-800",
};

function fvsColor(fvs: number): string {
  if (fvs >= 80) return "text-green-600";
  if (fvs >= 60) return "text-yellow-600";
  if (fvs >= 40) return "text-orange-600";
  return "text-red-600";
}

export default function BeneficiaryListPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [programFilter, setProgramFilter] = useState("all");

  const filtered = beneficiaries.filter((b) => {
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (programFilter !== "all" && b.program !== programFilter) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      if (!b.name.toLowerCase().includes(term) && !b.nid.includes(term) && !b.phone.includes(term)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("totalBeneficiaries", "Beneficiary List")}</h1>
          <p className="text-gray-500">{filtered.length} {tc("results")}</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          {tc("export")}
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, NID, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <select
              className="h-10 rounded-md border border-gray-300 px-3 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">{tc("status")} - All</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
            </select>
            <select
              className="h-10 rounded-md border border-gray-300 px-3 text-sm"
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
            >
              <option value="all">Program - All</option>
              <option value="Family Card">Family Card</option>
              <option value="Allowance">Allowance</option>
              <option value="TCB">TCB</option>
            </select>
            <Button variant="outline" size="sm" onClick={() => { setSearchTerm(""); setStatusFilter("all"); setProgramFilter("all"); }}>
              {tc("resetFilters")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Beneficiary Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tc("name")}</TableHead>
                <TableHead>NID</TableHead>
                <TableHead>{tc("phone")}</TableHead>
                <TableHead>FVS Score</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Last Payment</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell className="font-mono text-sm">{b.nid}</TableCell>
                  <TableCell>{b.phone}</TableCell>
                  <TableCell>
                    <span className={`font-bold ${fvsColor(b.fvs)}`}>{b.fvs}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[b.status]}>{b.status}</Badge>
                  </TableCell>
                  <TableCell>{b.program}</TableCell>
                  <TableCell>{b.lastPayment}</TableCell>
                  <TableCell>
                    <Link href={`/district/beneficiaries/${b.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        {tc("view")}
                      </Button>
                    </Link>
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
