import { DashboardLayout } from "../../components/DashboardLayout";
import { operatorInvestors } from "../../../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Search, Mail, MessageSquare } from "lucide-react";

export default function OperatorInvestors() {
  return (
    <DashboardLayout role="operator">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Investors</h1>
            <p className="text-slate-600">Manage your investor relationships</p>
          </div>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 px-4 py-2 text-sm">
            {operatorInvestors.length} total investors
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <Input placeholder="Search investors..." className="pl-10" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {operatorInvestors.map((investor) => (
                <div key={investor.id} className="p-5 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-semibold text-white">{investor.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1">{investor.name}</h4>
                        <p className="text-sm text-slate-600 mb-2">{investor.email}</p>
                        <div className="flex items-center gap-2 mb-3">
                          {investor.projects.map((project, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {project}
                            </Badge>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-xs text-slate-600">Total Invested</p>
                            <p className="font-semibold text-slate-900">${investor.totalInvested.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Joined</p>
                            <p className="font-semibold text-slate-900">{new Date(investor.joinedDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
