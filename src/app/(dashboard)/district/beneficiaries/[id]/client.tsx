"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { beneficiaryProfile } from "@/lib/mock-data";
import { User, CreditCard, History, ShieldCheck, MessageSquare, Users } from "lucide-react";

function fvsGaugeColor(score: number): string {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  if (score >= 40) return "bg-orange-500";
  return "bg-red-500";
}

export function BeneficiaryProfileClient({ id }: { id: string }) {
  const t = useTranslation("beneficiary");
  const tc = useTranslation("common");

  const profile = beneficiaryProfile;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl bg-[#1e3a5f] text-white">
                {profile.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-[#1e3a5f]">{profile.name}</h1>
                <Badge className={profile.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                  {profile.status}
                </Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">{t("nid", "NID")}</p>
                  <p className="font-mono font-medium">{profile.nid}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("phone")}</p>
                  <p className="font-medium">{profile.phone}</p>
                </div>
                <div>
                  <p className="text-gray-500">DOB</p>
                  <p className="font-medium">{profile.dob}</p>
                </div>
                <div>
                  <p className="text-gray-500">{tc("address")}</p>
                  <p className="font-medium text-xs">{profile.address}</p>
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">{t("familyScore", "FVS Score")}</p>
              <div className="relative w-20 h-20">
                <div className={`w-20 h-20 rounded-full ${fvsGaugeColor(profile.fvs)} flex items-center justify-center`}>
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
                    <span className="text-2xl font-bold">{profile.fvs}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal">
        <TabsList className="w-full justify-start flex-wrap">
          <TabsTrigger value="personal"><User className="h-4 w-4 mr-1" /> Personal Info</TabsTrigger>
          <TabsTrigger value="household"><Users className="h-4 w-4 mr-1" /> Household</TabsTrigger>
          <TabsTrigger value="payments"><CreditCard className="h-4 w-4 mr-1" /> Payments</TabsTrigger>
          <TabsTrigger value="scores"><History className="h-4 w-4 mr-1" /> Score History</TabsTrigger>
          <TabsTrigger value="verification"><ShieldCheck className="h-4 w-4 mr-1" /> Verification</TabsTrigger>
          <TabsTrigger value="grievances"><MessageSquare className="h-4 w-4 mr-1" /> {t("grievances")}</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div><p className="text-sm text-gray-500">{tc("name")}</p><p className="font-medium">{profile.name}</p></div>
                <div><p className="text-sm text-gray-500">{t("nid", "NID")}</p><p className="font-mono">{profile.nid}</p></div>
                <div><p className="text-sm text-gray-500">{tc("phone")}</p><p>{profile.phone}</p></div>
                <div><p className="text-sm text-gray-500">DOB</p><p>{profile.dob}</p></div>
                <div><p className="text-sm text-gray-500">Gender</p><p>{profile.gender}</p></div>
                <div><p className="text-sm text-gray-500">{tc("address")}</p><p className="text-sm">{profile.address}</p></div>
                <div><p className="text-sm text-gray-500">Registered</p><p>{profile.registeredDate}</p></div>
                <div><p className="text-sm text-gray-500">Last Verified</p><p>{profile.lastVerified}</p></div>
                <div><p className="text-sm text-gray-500">FPS Score</p><p className="font-bold">{profile.fps}</p></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="household">
          <Card>
            <CardHeader><CardTitle>{t("familySize", "Household Members")} ({profile.householdMembers.length})</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tc("name")}</TableHead>
                    <TableHead>Relation</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>NID</TableHead>
                    <TableHead>Education</TableHead>
                    <TableHead>Occupation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profile.householdMembers.map((m, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{m.name}</TableCell>
                      <TableCell>{m.relation}</TableCell>
                      <TableCell>{m.age}</TableCell>
                      <TableCell>{m.gender}</TableCell>
                      <TableCell className="font-mono text-xs">{m.nid}</TableCell>
                      <TableCell>{m.education}</TableCell>
                      <TableCell>{m.occupation}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader><CardTitle>{t("paymentHistory")}</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tc("date")}</TableHead>
                    <TableHead>{t("paymentAmount", "Amount")}</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>{tc("status")}</TableHead>
                    <TableHead>Provider</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profile.paymentHistory.map((p, i) => (
                    <TableRow key={i}>
                      <TableCell>{p.date}</TableCell>
                      <TableCell className="font-semibold">৳{p.amount.toLocaleString()}</TableCell>
                      <TableCell>{p.program}</TableCell>
                      <TableCell>
                        <Badge className={p.status === "Completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{p.provider}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scores">
          <Card>
            <CardHeader><CardTitle>{t("scoreBreakdown", "Score History")}</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tc("date")}</TableHead>
                    <TableHead>FVS</TableHead>
                    <TableHead>FPS</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profile.scoreHistory.map((s, i) => (
                    <TableRow key={i}>
                      <TableCell>{s.date}</TableCell>
                      <TableCell className="font-bold">{s.fvs}</TableCell>
                      <TableCell className="font-bold">{s.fps}</TableCell>
                      <TableCell>
                        {i < profile.scoreHistory.length - 1 && (
                          <span className={s.fvs > profile.scoreHistory[i + 1].fvs ? "text-green-600" : "text-red-600"}>
                            {s.fvs > profile.scoreHistory[i + 1].fvs ? "+" : ""}{s.fvs - profile.scoreHistory[i + 1].fvs}
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification">
          <Card>
            <CardHeader><CardTitle>Verification Records</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tc("date")}</TableHead>
                    <TableHead>{tc("type")}</TableHead>
                    <TableHead>Officer</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Face Match</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profile.verificationRecords.map((v, i) => (
                    <TableRow key={i}>
                      <TableCell>{v.date}</TableCell>
                      <TableCell>{v.type}</TableCell>
                      <TableCell>{v.officer}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">{v.result}</Badge>
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">{v.faceMatch}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grievances">
          <Card>
            <CardHeader><CardTitle>{t("grievances")}</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>{tc("date")}</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>{tc("status")}</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profile.grievances.map((g) => (
                    <TableRow key={g.id}>
                      <TableCell className="font-mono">{g.id}</TableCell>
                      <TableCell>{g.date}</TableCell>
                      <TableCell>{g.category}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">{g.status}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">{g.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
