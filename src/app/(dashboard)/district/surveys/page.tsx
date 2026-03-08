"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { surveyQueue } from "@/lib/mock-data";
import { Eye, Check, X, CheckSquare } from "lucide-react";

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-800",
};

export default function SurveyApprovalPage() {
  const t = useTranslation("district");
  const tc = useTranslation("common");
  const tfo = useTranslation("fieldOfficer");

  const [selectedSurvey, setSelectedSurvey] = useState<(typeof surveyQueue)[0] | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectInput, setShowRejectInput] = useState(false);

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const toggleAll = () => {
    if (selectedIds.size === surveyQueue.filter((s) => s.status === "Pending").length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(surveyQueue.filter((s) => s.status === "Pending").map((s) => s.id)));
    }
  };

  const pendingCount = surveyQueue.filter((s) => s.status === "Pending").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("recentSurveys", "Survey Approval Queue")}</h1>
          <p className="text-gray-500">{pendingCount} {t("pendingSurveys", "surveys pending review")}</p>
        </div>
        {selectedIds.size > 0 && (
          <Button className="bg-[#006a4e] hover:bg-[#006a4e]/90">
            <CheckSquare className="h-4 w-4 mr-2" />
            {tc("approve")} ({selectedIds.size})
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === pendingCount && pendingCount > 0}
                    onChange={toggleAll}
                    className="rounded"
                  />
                </TableHead>
                <TableHead>{tfo("officerName", "Field Officer")}</TableHead>
                <TableHead>{tc("date")}</TableHead>
                <TableHead>{tc("address", "Location")}</TableHead>
                <TableHead>{tc("status")}</TableHead>
                <TableHead>Face Match %</TableHead>
                <TableHead>{tc("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {surveyQueue.map((survey) => (
                <TableRow key={survey.id}>
                  <TableCell>
                    {survey.status === "Pending" && (
                      <input
                        type="checkbox"
                        checked={selectedIds.has(survey.id)}
                        onChange={() => toggleSelect(survey.id)}
                        className="rounded"
                      />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{survey.fieldOfficer}</TableCell>
                  <TableCell>{survey.date}</TableCell>
                  <TableCell>{survey.location}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[survey.status]}>{survey.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${survey.faceMatch >= 80 ? "text-green-600" : survey.faceMatch >= 60 ? "text-yellow-600" : "text-red-600"}`}>
                      {survey.faceMatch}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedSurvey(survey)} title={tc("view")}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {survey.status === "Pending" && (
                        <>
                          <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700 hover:bg-green-50" title={tc("approve")}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50" title={tc("reject")}>
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Survey Detail Sheet */}
      <Sheet open={!!selectedSurvey} onOpenChange={() => { setSelectedSurvey(null); setShowRejectInput(false); setRejectReason(""); }}>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>{selectedSurvey?.household} - {selectedSurvey?.id}</SheetTitle>
            <SheetDescription>
              {tfo("surveyForm", "Survey submission details")}
            </SheetDescription>
          </SheetHeader>
          {selectedSurvey && (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">{tfo("officerName", "Field Officer")}</p>
                  <p className="font-medium">{selectedSurvey.fieldOfficer}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("date")}</p>
                  <p className="font-medium">{selectedSurvey.date}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("address", "Location")}</p>
                  <p className="font-medium">{selectedSurvey.location}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("status")}</p>
                  <Badge className={statusColors[selectedSurvey.status]}>{selectedSurvey.status}</Badge>
                </div>
                <div>
                  <p className="text-gray-500">NID</p>
                  <p className="font-medium">{selectedSurvey.nid}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("phone")}</p>
                  <p className="font-medium">{selectedSurvey.phone}</p>
                </div>
                <div>
                  <p className="text-gray-500">Members</p>
                  <p className="font-medium">{selectedSurvey.members}</p>
                </div>
                <div>
                  <p className="text-gray-500">Face Match</p>
                  <p className={`font-bold text-lg ${selectedSurvey.faceMatch >= 80 ? "text-green-600" : "text-red-600"}`}>
                    {selectedSurvey.faceMatch}%
                  </p>
                </div>
              </div>

              <Separator />

              {/* Photo placeholder */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Photos</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-24 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                    NID Photo
                  </div>
                  <div className="h-24 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                    Live Photo
                  </div>
                </div>
              </div>

              {/* Geo-tag info */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">{tfo("gpsLocation", "Geo-tag")}</p>
                <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded font-mono">
                  23.7461, 90.3742 (Accuracy: 5m)
                </p>
              </div>

              <Separator />

              {selectedSurvey.status === "Pending" && (
                <div className="space-y-3">
                  {showRejectInput ? (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Rejection Reason ({tc("required")})
                      </label>
                      <Input
                        placeholder="Enter reason for rejection..."
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button
                          variant="destructive"
                          disabled={!rejectReason.trim()}
                          className="flex-1"
                        >
                          {tc("confirm")} {tc("reject")}
                        </Button>
                        <Button variant="outline" onClick={() => { setShowRejectInput(false); setRejectReason(""); }}>
                          {tc("cancel")}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-[#006a4e] hover:bg-[#006a4e]/90">
                        <Check className="h-4 w-4 mr-2" />
                        {tc("approve")}
                      </Button>
                      <Button variant="destructive" className="flex-1" onClick={() => setShowRejectInput(true)}>
                        <X className="h-4 w-4 mr-2" />
                        {tc("reject")}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
