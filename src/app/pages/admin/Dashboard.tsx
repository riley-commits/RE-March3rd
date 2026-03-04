import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Users, Building2, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Badge } from "../../components/ui/badge";

const platformGrowthData = [
  { month: "Sep", users: 180, projects: 8, capital: 12.5 },
  { month: "Oct", users: 210, projects: 12, capital: 18.2 },
  { month: "Nov", users: 245, projects: 16, capital: 24.8 },
  { month: "Dec", users: 280, projects: 21, capital: 31.5 },
  { month: "Jan", users: 320, projects: 28, capital: 38.9 },
  { month: "Feb", users: 365, projects: 35, capital: 43.2 },
  { month: "Mar", users: 415, projects: 42, capital: 47.3 },
];

const userTypeData = [
  { type: "Investors", count: 350 },
  { type: "Operators", count: 42 },
  { type: "Pending", count: 23 },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Users</p>
                  <h3 className="text-3xl font-bold text-slate-900">415</h3>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-700" />
                </div>
              </div>
              <p className="text-sm text-emerald-600">+12% this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Active Projects</p>
                  <h3 className="text-3xl font-bold text-slate-900">42</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-emerald-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600">8 pending approval</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Capital Raised</p>
                  <h3 className="text-3xl font-bold text-slate-900">$47.3M</h3>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-700" />
                </div>
              </div>
              <p className="text-sm text-emerald-600">+$4.1M this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Platform Revenue</p>
                  <h3 className="text-3xl font-bold text-slate-900">$1.42M</h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-700" />
                </div>
              </div>
              <p className="text-sm text-emerald-600">+18% this quarter</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={platformGrowthData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={userTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="type" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pending Approvals</CardTitle>
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                15 pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { type: "Project", name: "Houston Warehouse Conversion", operator: "Skyline Capital Partners", date: "2 days ago" },
              { type: "User", name: "Emily Rodriguez", role: "Investor", date: "3 days ago" },
              { type: "Project", name: "Dallas Office Complex", operator: "RedRock Investments", date: "5 days ago" },
              { type: "User", name: "John Smith", role: "Operator", date: "1 week ago" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    {item.type === "Project" ? (
                      <Building2 className="w-5 h-5 text-amber-700" />
                    ) : (
                      <Users className="w-5 h-5 text-amber-700" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-slate-900">{item.name}</h4>
                      <Badge variant="outline" className="text-xs">{item.type}</Badge>
                    </div>
                    <p className="text-sm text-slate-600">
                      {item.type === "Project" ? `by ${item.operator}` : item.role} • {item.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-sm font-medium">
                    Review
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { action: "New project approved", detail: "Downtown Austin Mixed-Use Development", time: "1 hour ago" },
              { action: "User registered", detail: "Sarah Johnson (Investor)", time: "3 hours ago" },
              { action: "Funding milestone", detail: "Phoenix BRRRR reached 50% funding", time: "5 hours ago" },
              { action: "Project completed", detail: "Seattle Apartment Value-Add closed successfully", time: "1 day ago" },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-blue-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">{activity.action}</h4>
                  <p className="text-sm text-slate-600 mb-1">{activity.detail}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
