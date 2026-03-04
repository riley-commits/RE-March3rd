import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { TrendingUp, DollarSign, Briefcase, TrendingDown, ArrowUpRight, Sparkles } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const portfolioData = [
  { month: "Sep", value: 0 },
  { month: "Oct", value: 0 },
  { month: "Nov", value: 50000 },
  { month: "Dec", value: 52500 },
  { month: "Jan", value: 78200 },
  { month: "Feb", value: 82100 },
  { month: "Mar", value: 160800 },
];

const distributionsData = [
  { month: "Nov", amount: 0 },
  { month: "Dec", amount: 1200 },
  { month: "Jan", amount: 2400 },
  { month: "Feb", amount: 1800 },
  { month: "Mar", amount: 2600 },
];

export default function InvestorDashboard() {
  return (
    <DashboardLayout role="investor">
      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Invested</p>
                  <h3 className="text-3xl font-bold text-slate-900">$150,000</h3>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-700" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-600 flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4" />
                  +$75,000
                </span>
                <span className="text-slate-500">this quarter</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Active Investments</p>
                  <h3 className="text-3xl font-bold text-slate-900">3</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-emerald-700" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600">Across 3 operators</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Current Value</p>
                  <h3 className="text-3xl font-bold text-slate-900">$160,800</h3>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-700" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-600 flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4" />
                  +7.2%
                </span>
                <span className="text-slate-500">unrealized gain</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Portfolio IRR</p>
                  <h3 className="text-3xl font-bold text-slate-900">18.4%</h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-700" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600">Projected annualized</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Value</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={portfolioData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distributions Received</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={distributionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights + Recent Activity */}
        <div className="grid grid-cols-3 gap-6">
          <Card className="col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Activity</CardTitle>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700">View all</a>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-green-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">Distribution received</p>
                    <p className="text-sm text-slate-600">Downtown Austin Mixed-Use Development</p>
                    <p className="text-xs text-slate-500 mt-1">March 1, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">+$1,250</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-blue-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">New investment</p>
                    <p className="text-sm text-slate-600">Denver Multifamily Acquisition</p>
                    <p className="text-xs text-slate-500 mt-1">January 10, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">$25,000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-purple-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">Valuation update</p>
                    <p className="text-sm text-slate-600">Seattle Apartment Value-Add</p>
                    <p className="text-xs text-slate-500 mt-1">February 15, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">+8.3%</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-green-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">Distribution received</p>
                    <p className="text-sm text-slate-600">Seattle Apartment Value-Add</p>
                    <p className="text-xs text-slate-500 mt-1">February 1, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">+$2,050</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-700" />
                <CardTitle className="text-blue-900">AI Portfolio Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1 text-sm">Strong Performance</h4>
                    <p className="text-xs text-slate-600">Your portfolio is outperforming market benchmarks by 4.2%</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-100">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4 text-purple-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1 text-sm">Diversification Tip</h4>
                    <p className="text-xs text-slate-600">Consider adding a BRRRR project to balance your development holdings</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-emerald-100">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1 text-sm">New Opportunity</h4>
                    <p className="text-xs text-slate-600">Phoenix BRRRR matches your investment criteria (8.5/10)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
