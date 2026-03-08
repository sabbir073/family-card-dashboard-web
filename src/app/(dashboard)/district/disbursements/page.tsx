"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { disbursementCycle } from "@/lib/mock-data";
import { CheckCircle2, Circle, ArrowRight, AlertTriangle, Banknote } from "lucide-react";

export default function DisbursementsPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");

  const { phases, failedTransactions, reconciliation } = disbursementCycle;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("disbursementStatus", "Disbursements")}</h1>
        <p className="text-gray-500">March 2026 Cycle</p>
      </div>

      {/* Phase Indicator */}
      <Card>
        <CardHeader>
          <CardTitle>Current Cycle Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-2">
            {phases.map((phase, index) => (
              <div key={phase.name} className="flex items-center gap-2">
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  phase.status === "complete" ? "bg-green-50 border border-green-200" :
                  phase.status === "active" ? "bg-blue-50 border-2 border-blue-400" :
                  "bg-gray-50 border border-gray-200"
                }`}>
                  {phase.status === "complete" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : phase.status === "active" ? (
                    <div className="h-5 w-5 rounded-full border-2 border-blue-500 bg-blue-500 animate-pulse" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-300" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${
                      phase.status === "complete" ? "text-green-700" :
                      phase.status === "active" ? "text-blue-700" :
                      "text-gray-400"
                    }`}>{phase.name}</p>
                    <p className="text-xs text-gray-400">{phase.date}</p>
                  </div>
                </div>
                {index < phases.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-gray-300 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Failed Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Failed Transactions
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Beneficiary</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Error Reason</TableHead>
                <TableHead>Retry Status</TableHead>
                <TableHead>{tc("date")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {failedTransactions.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="font-mono text-sm">{txn.id}</TableCell>
                  <TableCell className="font-medium">{txn.beneficiary}</TableCell>
                  <TableCell className="font-semibold">৳{txn.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-red-600 text-sm">{txn.error}</TableCell>
                  <TableCell>
                    <Badge className={
                      txn.retryStatus.includes("Success") ? "bg-green-100 text-green-800" :
                      txn.retryStatus === "Scheduled" ? "bg-blue-100 text-blue-800" :
                      txn.retryStatus === "Pending" ? "bg-yellow-100 text-yellow-800" :
                      "bg-orange-100 text-orange-800"
                    }>
                      {txn.retryStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>{txn.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Reconciliation Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Banknote className="h-5 w-5 text-[#006a4e]" />
            Reconciliation Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Treasury Allocated</p>
              <p className="text-2xl font-bold text-[#1e3a5f]">৳{(reconciliation.treasuryAllocated / 1000000000).toFixed(2)}B</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">BEFTN Settled</p>
              <p className="text-2xl font-bold text-[#006a4e]">৳{(reconciliation.beftnSettled / 1000000000).toFixed(2)}B</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600">MFS Confirmed</p>
              <p className="text-2xl font-bold text-[#c8a951]">৳{(reconciliation.mfsConfirmed / 1000000000).toFixed(2)}B</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-500 mb-1">
              <span>Settlement Progress</span>
              <span>{((reconciliation.mfsConfirmed / reconciliation.treasuryAllocated) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-[#006a4e] h-3 rounded-full"
                style={{ width: `${(reconciliation.mfsConfirmed / reconciliation.treasuryAllocated) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
