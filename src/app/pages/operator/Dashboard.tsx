import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { DollarSign, Building2, Users, TrendingUp, MessageSquare } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { operatorProjects } from "../../../data/mockData";
import { Progress } from "../../components/ui/progress";
import { Badge } from "../../components/ui/badge";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";

const monthlyFundingData = [
  { month: "Sep", amount: 0 },
  { month: "Oct", amount: 450000 },
  { month: "Nov", amount: 680000 },
  { month: "Dec", amount: 520000 },
  { month: "Jan", amount: 380000 },
  { month: "Feb", amount: 720000 },
  { month: "Mar", amount: 950000 },
];

const projectROIData = [
  { project: "Austin", roi: 24.5 },
  { project: "San Antonio", roi: 21.8 },
  { project: "Dallas", roi: 19.2 },
  { project: "Houston", roi: 22.4 },
];

export default function OperatorDashboard() {
  const totalRaised = operatorProjects.reduce((sum, p) => sum + p.currentRaise, 0);
  const activeProjects = operatorProjects.filter(p => p.status === "live").length;
  const totalInvestors = operatorProjects.reduce((sum, p) => sum + p.investorCount, 0);

  return (
    <DashboardLayout role="operator">
      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Capital Raised</p>
                  <h3 className="text-3xl font-bold text-slate-900">${(totalRaised / 1000000).toFixed(1)}M</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600">Across all projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Active Projects</p>
                  <h3 className="text-3xl font-bold text-slate-900">{activeProjects}</h3>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-blue-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600">{operatorProjects.length} total projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Investors</p>
                  <h3 className="text-3xl font-bold text-slate-900">{totalInvestors}</h3>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600">Unique investor relationships</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Avg. Project ROI</p>
                  <h3 className="text-3xl font-bold text-slate-900">22.0%</h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600">Projected returns</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Funding Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={monthlyFundingData}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorAmount)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project ROI Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={projectROIData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="project" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="roi" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Active Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active Fundraising Projects</CardTitle>
              <Link to="/operator/projects/create">
                <Button className="bg-emerald-600 hover:bg-emerald-700">Create New Project</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {operatorProjects.filter(p => p.status === "live").map((project) => (
              <div key={project.id} className="p-5 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-slate-900 text-lg">{project.name}</h4>
                      <Badge className="bg-green-600">Live</Badge>
                    </div>
                    <p className="text-sm text-slate-600">{project.investorCount} investors • Created {new Date(project.createdDate).toLocaleDateString()}</p>
                  </div>
                  <Link to={`/operator/projects/edit/${project.id}`}>
                    <Button variant="outline" size="sm">Manage</Button>
                  </Link>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-slate-600">Funding Progress</span>
                      <span className="font-semibold text-slate-900">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Raised</p>
                      <p className="font-semibold text-slate-900">${(project.currentRaise / 1000)}K</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Target</p>
                      <p className="font-semibold text-slate-900">${(project.targetRaise / 1000)}K</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Remaining</p>
                      <p className="font-semibold text-blue-700">${((project.targetRaise - project.currentRaise) / 1000)}K</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Messages</CardTitle>
              <Link to="/operator/messages">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { investor: "Sarah Johnson", message: "Thank you for the project update!", time: "2 hours ago" },
              { investor: "Michael Chen", message: "When is the next quarterly call?", time: "5 hours ago" },
              { investor: "Amanda Lee", message: "Received the distribution. Thanks!", time: "1 day ago" },
            ].map((msg, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-slate-900 text-sm">{msg.investor}</h4>
                    <span className="text-xs text-slate-500">{msg.time}</span>
                  </div>
                  <p className="text-sm text-slate-600">{msg.message}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
