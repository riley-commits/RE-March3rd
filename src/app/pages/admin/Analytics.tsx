import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const capitalFlowData = [
  { month: "Sep 25", inflow: 12.5, outflow: 0.8 },
  { month: "Oct 25", inflow: 18.2, outflow: 1.2 },
  { month: "Nov 25", inflow: 24.8, outflow: 2.1 },
  { month: "Dec 25", inflow: 31.5, outflow: 3.4 },
  { month: "Jan 26", inflow: 38.9, outflow: 4.2 },
  { month: "Feb 26", inflow: 43.2, outflow: 5.8 },
  { month: "Mar 26", inflow: 47.3, outflow: 6.5 },
];

const projectTypeData = [
  { type: "Multifamily", count: 18, value: 28.5 },
  { type: "Development", count: 12, value: 42.8 },
  { type: "BRRRR", count: 8, value: 18.2 },
  { type: "Flip", count: 4, value: 10.5 },
];

const projectTypeColors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

const regionData = [
  { region: "Texas", projects: 14, capital: 15.2 },
  { region: "Florida", projects: 9, capital: 11.8 },
  { region: "Arizona", projects: 7, capital: 8.4 },
  { region: "Colorado", projects: 6, capital: 6.9 },
  { region: "Tennessee", projects: 4, capital: 3.8 },
  { region: "Washington", projects: 2, capital: 1.2 },
];

export default function AdminAnalytics() {
  return (
    <DashboardLayout role="admin">
      <div className="p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Analytics & Insights</h1>
          <p className="text-slate-600">Platform performance metrics and trends</p>
        </div>

        {/* Capital Flow */}
        <Card>
          <CardHeader>
            <CardTitle>Capital Flow Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={capitalFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="inflow" stroke="#10b981" strokeWidth={2} name="Inflow ($M)" />
                <Line type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} name="Distributions ($M)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Project Type Distribution */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Projects by Type</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={projectTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, count }) => `${type}: ${count}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {projectTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={projectTypeColors[index % projectTypeColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Capital by Project Type ($M)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="type" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Geographic Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Regional Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionData.map((region, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900">{region.region}</span>
                    <div className="flex items-center gap-6">
                      <span className="text-slate-600">{region.projects} projects</span>
                      <span className="font-semibold text-slate-900">${region.capital}M</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                      style={{ width: `${(region.capital / 15.2) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Average Deal Size</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">$1.12M</h3>
                <p className="text-sm text-emerald-600">+8.3% vs last quarter</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Avg. Time to Fund</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">42 days</h3>
                <p className="text-sm text-emerald-600">-12% vs last quarter</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Platform Success Rate</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">98.2%</h3>
                <p className="text-sm text-slate-600">Fully funded projects</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
