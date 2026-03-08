"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldX, ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function UnauthorizedPage() {
  const t = useTranslation("errors");
  const tc = useTranslation("common");

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto">
            <ShieldX className="h-10 w-10 text-red-500" />
          </div>

          <h1 className="text-6xl font-bold text-[#1e3a5f] mt-6">403</h1>

          <h2 className="text-xl font-semibold text-gray-800 mt-4">
            {t("forbidden", "Access Forbidden")}
          </h2>

          <p className="text-gray-500 mt-2">
            {t("forbiddenMessage", "You do not have permission to access this page")}
          </p>

          <p className="text-gray-400 mt-2 text-sm">
            আপনার এই পৃষ্ঠায় প্রবেশের অনুমতি নেই
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 justify-center">
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t("goBack", "Go Back")}
            </Button>
            <Link href="/">
              <Button className="bg-[#1e3a5f]">
                <Home className="h-4 w-4 mr-2" />
                {t("goHome", "Go Home")}
              </Button>
            </Link>
          </div>

          <p className="text-xs text-gray-400 mt-6">
            {t("contactAdmin", "Contact your administrator if you believe this is an error")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
