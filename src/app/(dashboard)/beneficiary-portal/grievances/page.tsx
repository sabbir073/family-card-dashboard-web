"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { beneficiaryPortal } from "@/lib/mock-data";
import { MessageSquare, Plus } from "lucide-react";
import Link from "next/link";

const statusColors: Record<string, string> = {
  Resolved: "bg-green-100 text-green-800",
  Open: "bg-blue-100 text-blue-800",
  "In Progress": "bg-yellow-100 text-yellow-800",
};

export default function MyGrievancesPage() {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const { grievances: myGrievances } = beneficiaryPortal;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("myGrievances")}</h1>
          <p className="text-gray-500">{t("grievances")}</p>
        </div>
        <Link href="/beneficiary-portal/grievances/new">
          <Button className="bg-[#1e3a5f]">
            <Plus className="h-4 w-4 mr-2" />
            {t("submitGrievance", "File New Grievance")}
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {myGrievances.map((g) => (
          <Card key={g.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{g.category}</p>
                      <Badge className={statusColors[g.status] || statusColors["Open"]}>{g.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{g.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{g.id} - {g.date}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {myGrievances.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <MessageSquare className="h-12 w-12 text-gray-300 mx-auto" />
              <p className="text-gray-500 mt-2">{tc("noData")}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
