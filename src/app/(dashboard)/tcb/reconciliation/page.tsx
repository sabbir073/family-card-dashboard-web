"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { tcbReconciliationData as tcbReconciliation } from "@/lib/mock-data";
import { Scale, AlertTriangle } from "lucide-react";

export default function ReconciliationPage() {
  const t = useTranslation("tcb");
  const tc = useTranslation("common");

  const summaryCards = [
    { title: t("expected", "Allocated"), value: "12,800 MT", color: "#1e3a5f", lightBg: "bg-[#1e3a5f]/8" },
    { title: t("actual", "Distributed"), value: "8,900 MT", color: "#006a4e", lightBg: "bg-[#006a4e]/8" },
    { title: "Remaining", value: "3,900 MT", color: "#b8941f", lightBg: "bg-[#c8a951]/10" },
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
              <Scale className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">{t("reconciliationTitle", "Reconciliation")}</h1>
          <p className="text-white/70 mt-1">Compare allocated vs distributed vs remaining</p>
        </div>
      </div>

      {/* Three-column Summary */}
      <div className="grid grid-cols-3 gap-4">
        {summaryCards.map((stat) => (
          <Card key={stat.title} className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative">
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }}
            />
            <CardContent className="p-6 pt-7 text-center">
              <div className={`inline-flex p-2.5 rounded-2xl ${stat.lightBg} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <Scale className="h-4 w-4" style={{ color: stat.color }} />
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Per-item Breakdown */}
      <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <Scale className="h-5 w-5" />
            Per-item Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>{t("expected", "Allocated")} ({t("unit", "MT")})</TableHead>
                <TableHead>{t("actual", "Distributed")} ({t("unit", "MT")})</TableHead>
                <TableHead>Remaining ({t("unit", "MT")})</TableHead>
                <TableHead>% Complete</TableHead>
                <TableHead>{tc("status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tcbReconciliation.items.map((item) => {
                const pct = ((item.distributed / item.allocated) * 100).toFixed(1);
                return (
                  <TableRow key={item.item} className="hover:bg-[#1e3a5f]/5 transition-colors">
                    <TableCell className="font-medium">{item.item}</TableCell>
                    <TableCell>{item.allocated.toLocaleString()}</TableCell>
                    <TableCell>{item.distributed.toLocaleString()}</TableCell>
                    <TableCell>{item.remaining.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-[#006a4e] h-2 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-sm">{pct}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={
                        Number(pct) >= 80 ? "bg-green-100 text-green-800" :
                        Number(pct) >= 60 ? "bg-yellow-100 text-yellow-800" :
                        "bg-blue-100 text-blue-800"
                      }>
                        {t(Number(pct) >= 80 ? "matched" : "pending", Number(pct) >= 80 ? "On Track" : "In Progress")}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Discrepancy Highlights */}
      {tcbReconciliation.discrepancies.length > 0 && (
        <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-red-500/5 to-transparent">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Discrepancy Highlights
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>{t("expected")}</TableHead>
                  <TableHead>{t("actual")}</TableHead>
                  <TableHead>Difference</TableHead>
                  <TableHead>{t("variance", "Variance %")}</TableHead>
                  <TableHead>{tc("status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tcbReconciliation.discrepancies.map((d) => (
                  <TableRow key={d.item} className="bg-red-50/50">
                    <TableCell className="font-medium">{d.item}</TableCell>
                    <TableCell>{d.expected.toLocaleString()} MT</TableCell>
                    <TableCell>{d.actual.toLocaleString()} MT</TableCell>
                    <TableCell className="text-red-600 font-semibold">-{d.difference} MT</TableCell>
                    <TableCell className="text-red-600 font-semibold">{d.percentage.toFixed(2)}%</TableCell>
                    <TableCell>
                      <Badge className={d.status === "Alert" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}>
                        {d.status === "Alert" ? t("mismatch") : tc("warning")}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
