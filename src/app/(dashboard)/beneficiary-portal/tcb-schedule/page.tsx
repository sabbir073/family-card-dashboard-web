"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { beneficiaryPortal } from "@/lib/mock-data";
import { Calendar, MapPin } from "lucide-react";

export default function TCBSchedulePage() {
  const t = useTranslation("beneficiary");
  const ttcb = useTranslation("tcb");
  const tc = useTranslation("common");

  const { tcbSchedule } = beneficiaryPortal;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("tcbSchedule")}</h1>
        <p className="text-gray-500">{ttcb("scheduleTitle", "Upcoming TCB distributions near you")}</p>
      </div>

      {/* Map Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#006a4e]" />
            {ttcb("location", "Nearest Distribution Point")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] border-2 border-dashed border-[#006a4e] rounded-lg flex items-center justify-center bg-green-50/30">
            <div className="text-center">
              <MapPin className="h-8 w-8 text-[#006a4e] mx-auto" />
              <p className="text-lg font-semibold text-[#006a4e] mt-2">Dhanmondi Point A</p>
              <p className="text-sm text-gray-500">1.2 km from your location</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schedule Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#1e3a5f]" />
            {ttcb("nextDistribution", "Upcoming Distributions")}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>{tc("time")}</TableHead>
                <TableHead>{ttcb("location")}</TableHead>
                <TableHead>{ttcb("eligibleItems", "Items Available")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tcbSchedule.map((s, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{s.date}</TableCell>
                  <TableCell>{s.time}</TableCell>
                  <TableCell>{s.location}</TableCell>
                  <TableCell>{s.items}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
