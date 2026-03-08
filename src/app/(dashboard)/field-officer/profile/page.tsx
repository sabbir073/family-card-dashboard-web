"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { fieldOfficerProfile } from "@/lib/mock-data";
import { User, BarChart3, Smartphone, RefreshCw } from "lucide-react";

export default function OfficerProfilePage() {
  const t = useTranslation("fieldOfficer");
  const tc = useTranslation("common");

  const p = fieldOfficerProfile;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("profile")}</h1>
        <p className="text-gray-500">Officer profile and statistics</p>
      </div>

      {/* Personal Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#1e3a5f]" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl bg-[#1e3a5f] text-white">RU</AvatarFallback>
            </Avatar>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 flex-1">
              <div><p className="text-sm text-gray-500">{t("officerName")}</p><p className="font-medium">{p.name}</p></div>
              <div><p className="text-sm text-gray-500">{t("officerId")}</p><p className="font-mono">{p.id}</p></div>
              <div><p className="text-sm text-gray-500">{tc("phone")}</p><p>{p.phone}</p></div>
              <div><p className="text-sm text-gray-500">{tc("email")}</p><p className="text-sm">{p.email}</p></div>
              <div><p className="text-sm text-gray-500">Designation</p><p>{p.designation}</p></div>
              <div><p className="text-sm text-gray-500">{tc("district")}</p><p>{p.district}</p></div>
              <div><p className="text-sm text-gray-500">{tc("upazila")}</p><p>{p.upazila}</p></div>
              <div><p className="text-sm text-gray-500">Join Date</p><p>{p.joinDate}</p></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#006a4e]" />
            {t("performanceScore", "Performance Statistics")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">{t("surveysCompleted", "Total Registrations")}</p>
              <p className="text-3xl font-bold text-[#1e3a5f]">{p.totalRegistrations}</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Monthly Avg</p>
              <p className="text-3xl font-bold text-[#006a4e]">{p.monthlyAvg}</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600">{t("performanceScore", "Quality Score")}</p>
              <p className="text-3xl font-bold text-[#c8a951]">{p.qualityScore}</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600">Rejection Rate</p>
              <p className="text-3xl font-bold text-red-600">{p.rejectionRate}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Device Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-[#1e3a5f]" />
            Device Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div><p className="text-sm text-gray-500">Model</p><p className="font-medium">{p.device.model}</p></div>
            <div><p className="text-sm text-gray-500">OS</p><p>{p.device.os}</p></div>
            <div><p className="text-sm text-gray-500">App Version</p><p className="font-mono">{p.device.appVersion}</p></div>
            <div><p className="text-sm text-gray-500">Last Sync</p><p>{p.device.lastSync}</p></div>
            <div>
              <p className="text-sm text-gray-500">Battery</p>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div className={`h-2 rounded-full ${p.device.battery >= 50 ? "bg-green-500" : "bg-yellow-500"}`} style={{ width: `${p.device.battery}%` }} />
                </div>
                <span className="text-sm font-medium">{p.device.battery}%</span>
              </div>
            </div>
            <div><p className="text-sm text-gray-500">Storage</p><p>{p.device.storage}</p></div>
          </div>
        </CardContent>
      </Card>

      {/* Sync History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-[#1e3a5f]" />
            Sync History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tc("date")} &amp; {tc("time")}</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>{tc("status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {p.syncHistory.map((sync, i) => (
                <TableRow key={i}>
                  <TableCell>{sync.date}</TableCell>
                  <TableCell className="font-semibold">{sync.records}</TableCell>
                  <TableCell>
                    <Badge className={sync.status === "Success" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                      {sync.status}
                    </Badge>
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
