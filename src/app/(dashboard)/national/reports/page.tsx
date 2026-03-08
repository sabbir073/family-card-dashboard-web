"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { reportTemplates } from "@/lib/mock-data";
import { FileText, Download, Calendar, Settings2 } from "lucide-react";

export default function ReportsPage() {
  const t = useTranslation("sidebar");
  const tc = useTranslation("common");

  const [dateFrom, setDateFrom] = useState("2026-01-01");
  const [dateTo, setDateTo] = useState("2026-03-05");
  const [selectedFormat, setSelectedFormat] = useState("pdf");

  const iconMap: Record<string, typeof FileText> = {
    "RPT-001": FileText,
    "RPT-002": Calendar,
    "RPT-003": FileText,
    "RPT-004": Settings2,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("reports")}</h1>
        <p className="text-gray-500">Generate and download reports</p>
      </div>

      {/* Report Template Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTemplates.map((report) => {
          const Icon = iconMap[report.id] || FileText;
          return (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1e3a5f]/10">
                    <Icon className="h-5 w-5 text-[#1e3a5f]" />
                  </div>
                  <CardTitle className="text-base">{report.title}</CardTitle>
                </div>
                <CardDescription className="text-xs mt-2">{report.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    <p>Last: {report.lastGenerated}</p>
                    <p>Format: {report.format}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-1" />
                    {tc("download")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Report Builder Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-[#1e3a5f]" />
            Custom Report Builder
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{tc("from")}</label>
              <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{tc("to")}</label>
              <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{tc("district")}</label>
              <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                <option value="all">{tc("selectAll", "All Districts")}</option>
                <option value="dhaka">Dhaka</option>
                <option value="chittagong">Chittagong</option>
                <option value="rajshahi">Rajshahi</option>
                <option value="sylhet">Sylhet</option>
                <option value="khulna">Khulna</option>
                <option value="barisal">Barisal</option>
                <option value="rangpur">Rangpur</option>
                <option value="mymensingh">Mymensingh</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Programs</label>
              <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                <option value="all">{tc("selectAll", "All Programs")}</option>
                <option value="family-card">Family Card</option>
                <option value="old-age">Old Age Allowance</option>
                <option value="widow">Widow Allowance</option>
                <option value="disability">Disability Allowance</option>
                <option value="tcb">TCB Food Support</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Format</label>
              <select
                className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm"
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
              >
                <option value="pdf">PDF</option>
                <option value="xlsx">Excel (XLSX)</option>
                <option value="csv">CSV</option>
                <option value="json">JSON</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-[#1e3a5f] hover:bg-[#1e3a5f]/90">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
