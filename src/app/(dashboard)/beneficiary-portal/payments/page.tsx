"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { beneficiaryPortal } from "@/lib/mock-data";
import { CreditCard } from "lucide-react";

export default function PaymentHistoryPage() {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const { payments } = beneficiaryPortal;
  const totalReceived = payments.filter((p) => p.status === "Completed").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("paymentHistory")}</h1>
        <p className="text-gray-500">{t("myPayments")}</p>
      </div>

      {/* Total Summary */}
      <Card className="bg-gradient-to-r from-[#006a4e] to-[#1e3a5f] text-white">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <CreditCard className="h-10 w-10" />
            <div>
              <p className="text-sm opacity-75">{tc("total")} Received</p>
              <p className="text-3xl font-bold">৳{totalReceived.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("paymentDate", "Date")}</TableHead>
                <TableHead>{t("paymentAmount", "Amount")}</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>{t("paymentMethod", "Provider")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p, i) => (
                <TableRow key={i}>
                  <TableCell>{p.date}</TableCell>
                  <TableCell className="font-semibold">৳{p.amount.toLocaleString()}</TableCell>
                  <TableCell>{p.program}</TableCell>
                  <TableCell>
                    <Badge className={p.status === "Completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                      {p.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{p.provider}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
