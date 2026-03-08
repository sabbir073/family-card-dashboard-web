"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { tcbDistributionEvents, otpVerificationLog } from "@/lib/mock-data";
import { Truck, KeyRound, AlertTriangle } from "lucide-react";

const eventStatusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  Finishing: "bg-yellow-100 text-yellow-800",
  Completed: "bg-blue-100 text-blue-800",
};

const otpStatusColors: Record<string, string> = {
  Verified: "bg-green-100 text-green-800",
  Failed: "bg-red-100 text-red-800",
  Expired: "bg-gray-100 text-gray-800",
};

const anomalyAlerts = [
  { id: "ANM-001", type: "Duplicate Attempt", beneficiary: "Unknown (NID: 1990xxx)", location: "Dhanmondi Point A", time: "11:43:55", details: "Same NID attempted 3 times within 5 minutes" },
  { id: "ANM-002", type: "Velocity Violation", beneficiary: "Unknown", location: "Mirpur Point B", time: "11:38:45", details: "10 OTP requests from same device in 2 minutes" },
  { id: "ANM-003", type: "Location Mismatch", beneficiary: "Rafiq Mia", location: "Uttara Center", time: "10:15:30", details: "Beneficiary registered in Mohammadpur but attempting in Uttara" },
];

export default function DistributionPage() {
  const t = useTranslation("tcb");
  const tc = useTranslation("common");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("distributionTitle", "Distribution")}</h1>
        <p className="text-gray-500">Active distribution events and verification</p>
      </div>

      {/* Active Distribution Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-[#1e3a5f]" />
            Active Distribution Events
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("truckNumber", "Truck ID")}</TableHead>
                <TableHead>{t("location")}</TableHead>
                <TableHead>Start Time</TableHead>
                <TableHead>{t("beneficiariesServed", "Families Served")}</TableHead>
                <TableHead>Remaining</TableHead>
                <TableHead>{tc("status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tcbDistributionEvents.map((evt) => (
                <TableRow key={evt.id}>
                  <TableCell className="font-mono font-medium">{evt.truckId}</TableCell>
                  <TableCell>{evt.location}</TableCell>
                  <TableCell>{evt.startTime}</TableCell>
                  <TableCell className="font-semibold">{evt.familiesServed}</TableCell>
                  <TableCell className={evt.remaining === 0 ? "text-gray-400" : "font-semibold"}>{evt.remaining}</TableCell>
                  <TableCell>
                    <Badge className={eventStatusColors[evt.status]}>{evt.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* OTP Verification Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-[#006a4e]" />
            OTP Verification Log
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tc("time")}</TableHead>
                <TableHead>Beneficiary</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Attempt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {otpVerificationLog.map((log, i) => (
                <TableRow key={i}>
                  <TableCell className="font-mono text-sm">{log.time}</TableCell>
                  <TableCell className={`font-medium ${log.beneficiary === "Unknown" ? "text-red-600" : ""}`}>{log.beneficiary}</TableCell>
                  <TableCell>
                    <Badge className={otpStatusColors[log.status]}>{log.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={log.attempt > 1 ? "text-orange-600 font-semibold" : ""}>{log.attempt}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Anomaly Alerts */}
      <Card className="border-orange-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600">
            <AlertTriangle className="h-5 w-5" />
            Anomaly Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {anomalyAlerts.map((alert) => (
              <div key={alert.id} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{alert.type}</span>
                  <span className="text-xs text-gray-500">{alert.time} - {alert.location}</span>
                </div>
                <p className="text-sm text-gray-600">{alert.details}</p>
                <p className="text-xs text-gray-400 mt-1">Beneficiary: {alert.beneficiary}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
