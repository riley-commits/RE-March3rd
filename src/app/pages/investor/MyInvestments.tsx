import { DashboardLayout } from "../../components/DashboardLayout";
import { mockInvestments } from "../../../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { TrendingUp, Calendar, DollarSign, ArrowUpRight } from "lucide-react";
import { Button } from "../../components/ui/button";

export default function InvestorMyInvestments() {
  const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.amountInvested, 0);
  const totalCurrentValue = mockInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalDistributions = mockInvestments.reduce((sum, inv) => sum + inv.distributions, 0);
  const totalGain = totalCurrentValue - totalInvested;
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(1);

  return (
    <DashboardLayout role="investor">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Investments</h1>
            <p className="text-slate-600">Track your active real estate investments</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Invested</p>
                  <h3 className="text-2xl font-bold text-slate-900">${totalInvested.toLocaleString()}</h3>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Current Value</p>
                  <h3 className="text-2xl font-bold text-slate-900">${totalCurrentValue.toLocaleString()}</h3>
                </div>
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Unrealized Gain</p>
                  <h3 className="text-2xl font-bold text-emerald-700">+${totalGain.toLocaleString()}</h3>
                </div>
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-emerald-700" />
                </div>
              </div>
              <p className="text-xs text-slate-600">+{totalGainPercent}%</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Distributions</p>
                  <h3 className="text-2xl font-bold text-slate-900">${totalDistributions.toLocaleString()}</h3>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investments List */}
        <div className="space-y-4">
          {mockInvestments.map((investment) => (
            <Card key={investment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-slate-900 text-lg">{investment.projectName}</h3>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {investment.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600">{investment.operator}</p>
                  </div>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>

                <div className="grid grid-cols-6 gap-6">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Invested</p>
                    <p className="font-semibold text-slate-900">${investment.amountInvested.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{investment.units} units</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 mb-1">Current Value</p>
                    <p className="font-semibold text-slate-900">${investment.currentValue.toLocaleString()}</p>
                    <p className="text-xs text-emerald-600 mt-0.5">
                      +{(((investment.currentValue - investment.amountInvested) / investment.amountInvested) * 100).toFixed(1)}%
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 mb-1">Unrealized Gain</p>
                    <p className="font-semibold text-emerald-700">
                      +${(investment.currentValue - investment.amountInvested).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 mb-1">Distributions</p>
                    <p className="font-semibold text-slate-900">${investment.distributions.toLocaleString()}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 mb-1">Projected Return</p>
                    <p className="font-semibold text-blue-700">+${investment.projectedReturn.toLocaleString()}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 mb-1">Investment Date</p>
                    <p className="font-semibold text-slate-900">{new Date(investment.dateInvested).toLocaleDateString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
