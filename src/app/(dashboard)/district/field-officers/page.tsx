"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { fieldOfficerList as fieldOfficers } from "@/lib/mock-data";
import { UserCheck, Smartphone, Battery, HardDrive } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

function qualityColor(score: number): string {
  if (score >= 90) return "text-green-600";
  if (score >= 75) return "text-yellow-600";
  return "text-red-600";
}

function batteryColor(pct: number): string {
  if (pct >= 60) return "text-green-600";
  if (pct >= 30) return "text-yellow-600";
  return "text-red-600";
}

export default function FieldOfficersPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");

  const chartData = fieldOfficers.map((fo) => ({
    name: fo.name.split(" ")[0],
    registrations: fo.registrations,
    quality: fo.qualityScore,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("officerPerformance", "Field Officer Metrics")}</h1>
        <p className="text-gray-500">{t("activeFieldOfficers", "Active field officers")}: {fieldOfficers.length}</p>
      </div>

      {/* Performance Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#1e3a5f" name="Registrations/week" radius={[4, 4, 0, 0]} />
                <Bar dataKey="quality" fill="#006a4e" name="Quality Score" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-[#1e3a5f]" />
            Officer Performance
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Officer</TableHead>
                <TableHead>Reg/Week</TableHead>
                <TableHead>Rejection %</TableHead>
                <TableHead>Quality Score</TableHead>
                <TableHead>Sync Freq</TableHead>
                <TableHead>Areas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fieldOfficers.map((fo) => (
                <TableRow key={fo.id}>
                  <TableCell className="font-medium">{fo.name}</TableCell>
                  <TableCell className="font-semibold">{fo.registrations}</TableCell>
                  <TableCell>
                    <span className={fo.rejectionRate > 10 ? "text-red-600 font-semibold" : "text-gray-700"}>
                      {fo.rejectionRate}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`font-bold ${qualityColor(fo.qualityScore)}`}>{fo.qualityScore}</span>
                  </TableCell>
                  <TableCell>{fo.syncFrequency}</TableCell>
                  <TableCell className="text-sm text-gray-500">{fo.areas}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Device Health */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-[#1e3a5f]" />
            Device Health Status
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Officer</TableHead>
                <TableHead>Last Sync</TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    <Battery className="h-4 w-4" /> Battery
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    <HardDrive className="h-4 w-4" /> Storage
                  </div>
                </TableHead>
                <TableHead>{tc("status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fieldOfficers.map((fo) => (
                <TableRow key={fo.id}>
                  <TableCell className="font-medium">{fo.name}</TableCell>
                  <TableCell className="text-sm">{fo.lastSync}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${fo.battery >= 60 ? "bg-green-500" : fo.battery >= 30 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${fo.battery}%` }} />
                      </div>
                      <span className={`text-sm font-medium ${batteryColor(fo.battery)}`}>{fo.battery}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${fo.storage < 60 ? "bg-green-500" : fo.storage < 80 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${fo.storage}%` }} />
                      </div>
                      <span className="text-sm">{fo.storage}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      fo.battery > 30 && fo.storage < 80 ? "bg-green-100 text-green-800" :
                      fo.battery <= 15 || fo.storage >= 85 ? "bg-red-100 text-red-800" :
                      "bg-yellow-100 text-yellow-800"
                    }>
                      {fo.battery > 30 && fo.storage < 80 ? "Healthy" :
                       fo.battery <= 15 || fo.storage >= 85 ? "Critical" : "Warning"}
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
