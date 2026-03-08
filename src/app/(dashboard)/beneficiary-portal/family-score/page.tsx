"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { beneficiaryPortal } from "@/lib/mock-data";
import { TrendingUp } from "lucide-react";

function scoreColor(score: number): { text: string; bg: string; band: string } {
  if (score >= 80) return { text: "text-green-600", bg: "bg-green-500", band: "Green - Graduating" };
  if (score >= 60) return { text: "text-yellow-600", bg: "bg-yellow-500", band: "Yellow - Improving" };
  if (score >= 40) return { text: "text-orange-600", bg: "bg-orange-500", band: "Orange - Stable" };
  return { text: "text-red-600", bg: "bg-red-500", band: "Red - Needs Support" };
}

export default function FamilyScorePage() {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const { fvsScore, fpsScore, scoreFactors } = beneficiaryPortal;
  const fvsColors = scoreColor(fvsScore);
  const fpsColors = scoreColor(fpsScore);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("familyScore")}</h1>
        <p className="text-gray-500">{t("scoreBreakdown")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* FVS Score */}
        <Card>
          <CardHeader>
            <CardTitle>FVS ({t("overallScore", "Family Vulnerability Score")})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center">
              <div className="relative w-40 h-40">
                <div className={`w-40 h-40 rounded-full ${fvsColors.bg} flex items-center justify-center`}>
                  <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center">
                    <span className={`text-5xl font-bold ${fvsColors.text}`}>{fvsScore}</span>
                  </div>
                </div>
              </div>
              <p className={`mt-3 font-semibold ${fvsColors.text}`}>{fvsColors.band}</p>
              <p className="text-sm text-gray-500 mt-1">0 (most vulnerable) to 100 (least vulnerable)</p>
            </div>
          </CardContent>
        </Card>

        {/* FPS Score */}
        <Card>
          <CardHeader>
            <CardTitle>FPS ({t("scoreImprovement", "Family Progress Score")})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center">
              {/* Progress Circle */}
              <div className="relative w-40 h-40">
                <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="70" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                  <circle
                    cx="80" cy="80" r="70"
                    stroke={fpsScore >= 60 ? "#006a4e" : fpsScore >= 40 ? "#c8a951" : "#dc2626"}
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(fpsScore / 100) * 440} 440`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-4xl font-bold ${fpsColors.text}`}>{fpsScore}</span>
                </div>
              </div>
              <p className={`mt-3 font-semibold ${fpsColors.text}`}>{fpsColors.band}</p>
              <p className="text-sm text-gray-500 mt-1">Progress toward graduation</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Score Factors Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#1e3a5f]" />
            {t("scoreBreakdown", "Score Factors")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scoreFactors.map((factor) => {
              const colors = scoreColor(factor.score);
              return (
                <div key={factor.factor}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">
                      {factor.factor === "Education" ? t("educationScore") :
                       factor.factor === "Health" ? t("healthScore") :
                       factor.factor === "Income" ? t("incomeScore") :
                       factor.factor}
                    </span>
                    <span className={`font-bold ${colors.text}`}>{factor.score}/100</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`${colors.bg} h-3 rounded-full transition-all`}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Weight: {factor.weight}%</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
