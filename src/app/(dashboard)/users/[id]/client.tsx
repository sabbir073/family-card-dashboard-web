"use client";

import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { users, auditLog } from "@/lib/mock-data";
import { ArrowLeft, Shield, Activity, Pencil, UserMinus } from "lucide-react";
import Link from "next/link";
import { useCanManageUser } from "@/lib/rbac/hooks";

export function UserDetailClient({ id }: { id: string }) {
  const t = useTranslation("admin");
  const tc = useTranslation("common");

  const user = users.find((u) => u.id === id) || users[0];
  const userLogs = auditLog.filter((log) => log.user === user.name).slice(0, 5);

  const { canManage } = useCanManageUser({
    role: user.roleKey,
    district_id: user.district_id,
    upazila_id: user.upazila_id,
  });

  const permissions = user.role === "National Admin"
    ? ["Dashboard - National", "Dashboard - District", "Beneficiary Management", "Survey Approval", "Disbursement", "Fraud Detection", "Grievance Management", "Reports & Analytics", "Audit Logs", "Disaster Management"]
    : user.role === "District Officer"
    ? ["Dashboard - District", "Beneficiary Management", "Survey Approval", "Disbursement", "Fraud Detection", "Grievance Management", "Disaster Management"]
    : user.role === "Field Officer"
    ? ["Beneficiary Management", "Field Operations", "Grievance Management"]
    : ["Transparency Portal"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/users">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[#1e3a5f]">User Detail</h1>
            <p className="text-gray-500">{user.id}</p>
          </div>
        </div>
        {canManage && (
          <div className="flex gap-2">
            <Button variant="outline">
              <Pencil className="h-4 w-4 mr-2" />
              {tc("edit")}
            </Button>
            <Button variant="outline" className="text-red-500 border-red-200 hover:bg-red-50">
              <UserMinus className="h-4 w-4 mr-2" />
              Deactivate
            </Button>
          </div>
        )}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl bg-[#1e3a5f] text-white">
                {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 flex-1">
              <div><p className="text-sm text-gray-500">{tc("name")}</p><p className="font-medium">{user.name}</p></div>
              <div><p className="text-sm text-gray-500">{tc("email")}</p><p className="text-sm">{user.email}</p></div>
              <div><p className="text-sm text-gray-500">{t("userRole")}</p><Badge variant="outline">{user.role}</Badge></div>
              <div><p className="text-sm text-gray-500">{tc("district")}</p><p>{user.district}</p></div>
              <div>
                <p className="text-sm text-gray-500">{t("userStatus", "Status")}</p>
                <Badge className={user.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                  {user.status}
                </Badge>
              </div>
              <div><p className="text-sm text-gray-500">{t("lastActive")}</p><p className="text-sm">{user.lastLogin}</p></div>
              <div><p className="text-sm text-gray-500">{t("createdBy")}</p><p className="text-sm">{user.created_by ?? "-"}</p></div>
              <div><p className="text-sm text-gray-500">{t("managedBy")}</p><p className="text-sm">{user.managed_by ?? "-"}</p></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#1e3a5f]" />
            {t("rolePermissions", "Permissions")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {permissions.map((p) => (
              <Badge key={p} variant="outline" className="py-1 px-3">{p}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#006a4e]" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {userLogs.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("auditTimestamp", "Time")}</TableHead>
                  <TableHead>{t("auditAction", "Action")}</TableHead>
                  <TableHead>Module</TableHead>
                  <TableHead>{t("auditDetails", "Details")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-sm">{log.timestamp}</TableCell>
                    <TableCell><Badge variant="outline">{log.action}</Badge></TableCell>
                    <TableCell>{log.module}</TableCell>
                    <TableCell className="text-sm text-gray-500 max-w-[300px] truncate">{log.details}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="p-6 text-center text-gray-500">{tc("noData")}</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
