import { DashboardLayout } from "../../components/DashboardLayout";
import { mockUsers } from "../../../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Search, MoreHorizontal, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useState } from "react";

const statusColors: Record<string, string> = {
  approved: "bg-green-100 text-green-700 border-green-200",
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, any> = {
  approved: CheckCircle2,
  pending: Clock,
  rejected: XCircle,
};

export default function AdminUsers() {
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredUsers = mockUsers.filter(user => {
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesRole && matchesStatus;
  });

  return (
    <DashboardLayout role="admin">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">User Management</h1>
            <p className="text-slate-600">Manage platform users and permissions</p>
          </div>
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 px-4 py-2 text-sm">
            {mockUsers.length} total users
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <Input placeholder="Search users..." className="pl-10" />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="investor">Investors</SelectItem>
                  <SelectItem value="operator">Operators</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">User</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">KYC</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Joined</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Invested</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => {
                    const StatusIcon = statusIcons[user.status];
                    return (
                      <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-white">
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{user.name}</p>
                              <p className="text-sm text-slate-600">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="outline" className="capitalize">
                            {user.role}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="outline" className={`${statusColors[user.status]} capitalize gap-1`}>
                            <StatusIcon className="w-3 h-3" />
                            {user.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="outline" className={
                            user.kycStatus === "verified" 
                              ? "bg-green-100 text-green-700 border-green-200"
                              : user.kycStatus === "pending"
                              ? "bg-amber-100 text-amber-700 border-amber-200"
                              : "bg-red-100 text-red-700 border-red-200"
                          }>
                            {user.kycStatus}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-sm text-slate-900">
                            {new Date(user.joinedDate).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-sm font-semibold text-slate-900">
                            {user.totalInvested > 0 ? `$${user.totalInvested.toLocaleString()}` : "-"}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end gap-2">
                            {user.status === "pending" && (
                              <>
                                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs">
                                  Approve
                                </Button>
                                <Button size="sm" variant="outline" className="text-xs">
                                  Reject
                                </Button>
                              </>
                            )}
                            {user.status === "approved" && (
                              <Button size="sm" variant="outline" className="text-xs">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
