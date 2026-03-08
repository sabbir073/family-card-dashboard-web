"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { womenEmpowerment } from "@/lib/mock-data";
import { BookOpen, Wallet, CreditCard, GraduationCap, Play, CheckCircle2, Circle } from "lucide-react";

const lessonStatusColors: Record<string, string> = {
  Completed: "bg-green-100 text-green-800",
  "In Progress": "bg-blue-100 text-blue-800",
  "Not Started": "bg-gray-100 text-gray-800",
};

export default function WomenEmpowermentPage() {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const { videoLessons, savingsGoal, loanProducts, trainingPrograms } = womenEmpowerment;

  const savingsPct = (savingsGoal.current / savingsGoal.target) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("womenEmpowerment")}</h1>
        <p className="text-gray-500">{t("skillDevelopment", "Financial literacy, savings, and training")}</p>
      </div>

      {/* Financial Literacy - Video Lessons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#1e3a5f]" />
            Financial Literacy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videoLessons.map((lesson) => (
              <div key={lesson.id} className="flex items-start gap-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-2 rounded-full bg-blue-50">
                  {lesson.status === "Completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : lesson.status === "In Progress" ? (
                    <Play className="h-5 w-5 text-blue-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{lesson.title}</p>
                    <Badge className={lessonStatusColors[lesson.status]}>{lesson.status}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{lesson.description}</p>
                  <p className="text-xs text-gray-400 mt-1">{lesson.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Savings Tracker */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-[#006a4e]" />
            Savings Tracker
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-md">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Progress toward goal</span>
              <span className="font-semibold">
                {savingsGoal.currency}{savingsGoal.current.toLocaleString()} / {savingsGoal.currency}{savingsGoal.target.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-[#006a4e] h-4 rounded-full transition-all"
                style={{ width: `${savingsPct}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">{savingsPct.toFixed(1)}% complete</p>
          </div>
        </CardContent>
      </Card>

      {/* Loan Products */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#c8a951]" />
            {t("microfinance", "Loan Products")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loanProducts.map((loan) => (
              <div key={loan.id} className="p-4 border rounded-lg">
                <p className="font-semibold text-[#1e3a5f]">{loan.name}</p>
                <div className="mt-2 space-y-1 text-sm">
                  <p><span className="text-gray-500">Amount:</span> {loan.amount}</p>
                  <p><span className="text-gray-500">Rate:</span> {loan.rate}</p>
                  <p><span className="text-gray-500">Term:</span> {loan.term}</p>
                  <p><span className="text-gray-500">Provider:</span> {loan.provider}</p>
                </div>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  {tc("details")}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Training Programs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-purple-600" />
            {t("trainingPrograms")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trainingPrograms.map((program) => (
              <div key={program.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{program.name}</p>
                  <p className="text-xs text-gray-500">
                    Duration: {program.duration} | Start: {program.startDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm">
                    <span className="font-semibold">{program.enrolled}</span>/{program.seats} seats
                  </p>
                  <Badge className={
                    program.enrolled >= program.seats ? "bg-red-100 text-red-800" :
                    program.enrolled >= program.seats * 0.8 ? "bg-yellow-100 text-yellow-800" :
                    "bg-green-100 text-green-800"
                  }>
                    {program.enrolled >= program.seats ? "Full" : `${program.seats - program.enrolled} left`}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
