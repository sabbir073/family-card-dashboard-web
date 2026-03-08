"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { drilldownData } from "@/lib/mock-data";
import { ChevronRight, ArrowLeft, Users, Banknote, ShieldAlert, FolderKanban } from "lucide-react";
import Link from "next/link";

export function DrilldownClient({ level, id }: { level: string; id: string }) {
  const t = useTranslation("national");
  const tc = useTranslation("common");

  const data = drilldownData[id] || drilldownData["national"];

  const breadcrumbLevels = ["National", "Division", "District", "Upazila", "Union"];
  const currentLevelIndex = breadcrumbLevels.indexOf(data.level);

  const nextLevel = breadcrumbLevels[currentLevelIndex + 1]?.toLowerCase() || "family";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link href="/national" className="text-[#1e3a5f] hover:underline">
          {t("title")}
        </Link>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-medium text-gray-700">{data.name}</span>
        <span className="text-gray-400">({data.level})</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{data.name}</h1>
          <p className="text-gray-500">{t("drillDown")} - {data.level} Level</p>
        </div>
        <Button variant="outline" onClick={() => window.history.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {tc("back")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-blue-50">
              <Users className="h-6 w-6 text-[#1e3a5f]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("totalFamilies")}</p>
              <p className="text-xl font-bold">{data.stats.families.toLocaleString("en-IN")}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-green-50">
              <Banknote className="h-6 w-6 text-[#006a4e]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("totalDisbursed")}</p>
              <p className="text-xl font-bold">৳{(data.stats.disbursed / 1000000000).toFixed(1)}B</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-red-50">
              <ShieldAlert className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("fraudDetected")}</p>
              <p className="text-xl font-bold">{data.stats.fraudAlerts.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-yellow-50">
              <FolderKanban className="h-6 w-6 text-[#c8a951]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Programs</p>
              <p className="text-xl font-bold">{data.stats.programs}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {nextLevel.charAt(0).toUpperCase() + nextLevel.slice(1)}-level Entities
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tc("name")}</TableHead>
                <TableHead>{t("totalFamilies")}</TableHead>
                <TableHead>{t("totalDisbursed")}</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.children.map((child) => (
                <TableRow key={child.id}>
                  <TableCell className="font-medium">{child.name}</TableCell>
                  <TableCell>{child.families.toLocaleString("en-IN")}</TableCell>
                  <TableCell>৳{(child.disbursed / 1000000000).toFixed(2)}B</TableCell>
                  <TableCell>
                    <Link href={`/national/drilldown/${nextLevel}/${child.id}`}>
                      <Button variant="ghost" size="sm">
                        {t("drillDown")}
                        <ChevronRight className="h-4 w-4 ml-1" />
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
