"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { disasterDetail } from "@/lib/mock-data";
import { ArrowLeft, CloudRain, Clock, Banknote, MapPin, Users } from "lucide-react";
import Link from "next/link";

const levelColors: Record<string, string> = {
  Watch: "bg-blue-100 text-blue-800",
  Warning: "bg-orange-100 text-orange-800",
  Emergency: "bg-red-100 text-red-800",
};

export function DisasterDetailClient({ id }: { id: string }) {
  const t = useTranslation("disaster");
  const tc = useTranslation("common");

  const d = disasterDetail;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/disaster">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{d.name}</h1>
          <p className="text-gray-500">{d.affectedArea}</p>
        </div>
      </div>

      <Card className="border-l-4 border-l-red-500">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-500">{t("disasterType")}</p>
              <div className="flex items-center gap-2 mt-1">
                <CloudRain className="h-5 w-5 text-blue-500" />
                <span className="font-medium">{t(d.type.toLowerCase() as "flood", d.type)}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("alertLevel")}</p>
              <Badge className={`mt-1 ${levelColors[d.level]}`}>{d.level}</Badge>
            </div>
            <div>
              <p className="text-sm text-gray-500">Start Date</p>
              <p className="font-medium">{d.startDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("affectedFamilies")}</p>
              <p className="text-xl font-bold text-red-600">{d.familiesAffected.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500">{t("affectedZones")}:</span>
            {d.affectedDistricts.map((district) => (
              <Badge key={district} variant="outline">{district}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50">
          <CardContent className="p-4 text-center">
            <Banknote className="h-6 w-6 text-[#1e3a5f] mx-auto" />
            <p className="text-sm text-gray-600 mt-1">Total Allocated</p>
            <p className="text-xl font-bold text-[#1e3a5f]">৳{(d.emergencyPayments.total / 1000000).toFixed(0)}M</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50">
          <CardContent className="p-4 text-center">
            <Banknote className="h-6 w-6 text-[#006a4e] mx-auto" />
            <p className="text-sm text-gray-600 mt-1">{t("reliefDistributed", "Disbursed")}</p>
            <p className="text-xl font-bold text-[#006a4e]">৳{(d.emergencyPayments.disbursed / 1000000).toFixed(0)}M</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50">
          <CardContent className="p-4 text-center">
            <Banknote className="h-6 w-6 text-[#c8a951] mx-auto" />
            <p className="text-sm text-gray-600 mt-1">Pending</p>
            <p className="text-xl font-bold text-[#c8a951]">৳{(d.emergencyPayments.pending / 1000000).toFixed(0)}M</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#1e3a5f]" />
            Response Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-4">
              {d.timeline.map((event, i) => (
                <div key={i} className="flex items-start gap-4 relative">
                  <div className={`z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    event.level === "Emergency" ? "bg-red-500" :
                    event.level === "Warning" ? "bg-orange-500" :
                    "bg-blue-500"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2">
                      <Badge className={levelColors[event.level]}>{event.level}</Badge>
                      <span className="text-xs text-gray-400">{event.date}</span>
                    </div>
                    <p className="text-sm mt-1">{event.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-red-500" />
            {t("affectedFamilies", "Affected Beneficiaries")}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>{tc("name")}</TableHead>
                <TableHead>{tc("district")}</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {d.affectedBeneficiaries.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm">{b.id}</TableCell>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell>{b.district}</TableCell>
                  <TableCell>
                    <Badge className={
                      b.status.includes("Sent") ? "bg-green-100 text-green-800" :
                      b.status.includes("Pending") ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }>
                      {b.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold">৳{b.amount.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            Affected Zones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] border-2 border-dashed border-red-400 rounded-lg flex items-center justify-center bg-red-50/30">
            <div className="text-center">
              <MapPin className="h-8 w-8 text-red-500 mx-auto" />
              <p className="text-lg font-semibold text-red-600 mt-2">Affected Zone Map - Coming Soon</p>
              <p className="text-sm text-gray-500">{d.affectedDistricts.join(", ")}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
