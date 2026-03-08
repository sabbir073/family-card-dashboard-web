"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  tcbInventoryData,
  tcbDistributionPoints,
} from "@/lib/mock-data";
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { Package, AlertTriangle, Warehouse } from "lucide-react";

const CHART_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  "Low Stock": "bg-yellow-100 text-yellow-800",
  Critical: "bg-red-100 text-red-800",
};

// Generate 6-month inline stock trend data
const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const stockTrendData = months.map((month, idx) => {
  const factor = 0.7 + idx * 0.06;
  return {
    month,
    Rice: Math.round(5000 * factor),
    Oil: Math.round(2000 * factor),
    Sugar: Math.round(1500 * factor),
    Lentils: Math.round(1800 * factor),
    Onion: Math.round(2500 * factor),
    Avg: Math.round(2560 * factor),
  };
});

const lowStockPoints = tcbDistributionPoints.filter((p) => p.status !== "Active");

const itemColors = ["#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

export default function TCBInventoryPage() {
  const t = useTranslation("tcb");
  const tc = useTranslation("common");

  return (
    <div className="space-y-6">
      {/* Premium Gradient Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Package className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">
            {t("inventoryTitle", "TCB Inventory Management")}
          </h1>
          <p className="text-white/70 mt-1">
            {t("inventorySubtitle", "Stock levels, trends, and warehouse distribution")}
          </p>
        </div>
      </div>

      {/* Row 1: Item Stock Cards with RadialBarChart */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {tcbInventoryData.map((item, idx) => {
          const cardColor = itemColors[idx % itemColors.length];
          const radialData = [
            { name: item.item, value: item.percentage, fill: cardColor },
          ];
          return (
            <div
              key={item.item}
              className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${cardColor}, ${cardColor}88)` }} />
              <div className="p-4 flex flex-col items-center">
                <div className="h-[110px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      cx="50%"
                      cy="50%"
                      innerRadius="60%"
                      outerRadius="90%"
                      barSize={10}
                      data={radialData}
                      startAngle={180}
                      endAngle={0}
                    >
                      <RadialBar
                        dataKey="value"
                        cornerRadius={5}
                        background={{ fill: "#e5e7eb" }}
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xl font-bold text-gray-900">
                  {item.percentage}%
                </p>
                <p className="text-sm font-semibold mt-1" style={{ color: cardColor }}>{item.item}</p>
                <p className="text-xs text-gray-500">
                  {item.distributed.toLocaleString()} / {item.quantity.toLocaleString()} {item.unit}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: ComposedChart - Stock trend over time */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
              <Package className="h-4 w-4 text-[#1e3a5f]" />
            </div>
            Stock Trend Over 6 Months
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={360}>
            <ComposedChart data={stockTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                }}
              />
              <Legend />
              <Bar dataKey="Rice" fill="#3b82f6" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar dataKey="Oil" fill="#8b5cf6" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar dataKey="Sugar" fill="#ec4899" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar dataKey="Lentils" fill="#14b8a6" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar dataKey="Onion" fill="#f59e0b" radius={[3, 3, 0, 0]} barSize={14} />
              <Line
                type="monotone"
                dataKey="Avg"
                stroke="#1e3a5f"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Average"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Row 3: Warehouse table */}
      <Card className="rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
              <Warehouse className="h-4 w-4 text-[#1e3a5f]" />
            </div>
            Warehouse / Distribution Point Stock
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Rice</TableHead>
                <TableHead>Oil</TableHead>
                <TableHead>Sugar</TableHead>
                <TableHead>Lentils</TableHead>
                <TableHead>Onion</TableHead>
                <TableHead>{tc("status", "Status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tcbDistributionPoints.map((dp) => (
                <TableRow key={dp.id} className="hover:bg-[#1e3a5f]/5 transition-colors">
                  <TableCell className="font-mono text-sm">{dp.id}</TableCell>
                  <TableCell className="font-medium">{dp.location}</TableCell>
                  <TableCell>{dp.rice} MT</TableCell>
                  <TableCell>{dp.oil} MT</TableCell>
                  <TableCell>{dp.sugar} MT</TableCell>
                  <TableCell>{dp.lentils} MT</TableCell>
                  <TableCell>{dp.onion} MT</TableCell>
                  <TableCell>
                    <Badge className={`${statusColors[dp.status]} rounded-full`}>{dp.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Row 4: Low Stock Alerts */}
      {lowStockPoints.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-red-600 flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-red-100">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
            Low Stock Alerts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lowStockPoints.map((point) => (
              <div
                key={point.id}
                className="group bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default overflow-hidden relative"
              >
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #dc2626, #dc262688)" }} />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{point.location}</h3>
                    <Badge className="bg-red-100 text-red-800 rounded-full">{point.status}</Badge>
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {[
                      { label: "Rice", val: point.rice },
                      { label: "Oil", val: point.oil },
                      { label: "Sugar", val: point.sugar },
                      { label: "Lentils", val: point.lentils },
                      { label: "Onion", val: point.onion },
                    ].map((i) => (
                      <div key={i.label}>
                        <p className="text-xs text-gray-500">{i.label}</p>
                        <p className={`text-sm font-bold ${i.val < 20 ? "text-red-600" : "text-gray-900"}`}>
                          {i.val} MT
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
