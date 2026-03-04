import { DashboardLayout } from "../../components/DashboardLayout";
import { mockProjects } from "../../../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Progress } from "../../components/ui/progress";
import { Search, Eye, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { useState } from "react";

export default function AdminProjects() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredProjects = mockProjects.filter(project => {
    return statusFilter === "all" || project.status === statusFilter;
  });

  return (
    <DashboardLayout role="admin">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Project Management</h1>
            <p className="text-slate-600">Review and manage investment projects</p>
          </div>
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 px-4 py-2 text-sm">
            {mockProjects.length} total projects
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <Input placeholder="Search projects..." className="pl-10" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="p-6 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-slate-900 text-lg">{project.title}</h3>
                      <Badge className={
                        project.status === "live" ? "bg-green-600" :
                        project.status === "closed" ? "bg-blue-600" :
                        "bg-slate-600"
                      }>
                        {project.status}
                      </Badge>
                      <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 gap-1">
                        <Sparkles className="w-3 h-3" />
                        AI {project.aiScore}/10
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>{project.operator}</span>
                      <span>•</span>
                      <span>{project.location}</span>
                      <span>•</span>
                      <span>{project.type}</span>
                      <span>•</span>
                      <span>Risk: {project.riskRating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Eye className="w-4 h-4" />
                      Review
                    </Button>
                    {project.status === "draft" && (
                      <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="gap-1">
                          <XCircle className="w-4 h-4" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-6 mb-4">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Target Raise</p>
                    <p className="font-semibold text-slate-900">${(project.targetRaise / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Current Raise</p>
                    <p className="font-semibold text-emerald-700">${(project.currentRaise / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Projected ROI</p>
                    <p className="font-semibold text-slate-900">{project.projectedROI}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Min. Investment</p>
                    <p className="font-semibold text-slate-900">${(project.minInvestment / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Timeline</p>
                    <p className="font-semibold text-slate-900">{project.timeline}</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Funding Progress</span>
                    <span className="font-semibold text-slate-900">{project.fundingProgress}%</span>
                  </div>
                  <Progress value={project.fundingProgress} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
