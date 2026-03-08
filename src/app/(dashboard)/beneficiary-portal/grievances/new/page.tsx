"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewGrievancePage() {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const categories = [
    "Payment Delay",
    "Amount Dispute",
    "Eligibility Query",
    "Data Correction",
    "MFS Issue",
    "TCB Complaint",
    "Other",
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/beneficiary-portal/grievances">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("submitGrievance")}</h1>
          <p className="text-gray-500">Submit a new grievance or complaint</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("submitGrievance")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("grievanceSubject", "Category")} *
              </label>
              <select
                className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select a category...</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("grievanceDescription", "Description")} *
              </label>
              <Textarea
                placeholder="Describe your issue in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
            <Button
              className="bg-[#1e3a5f] hover:bg-[#1e3a5f]/90"
              disabled={!category || !description.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              {tc("submit")}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
