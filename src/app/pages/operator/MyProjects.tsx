import { DashboardLayout } from "../../components/DashboardLayout";
import { operatorProjects } from "../../../data/mockData";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";
import { Plus, Edit, Eye, MoreHorizontal } from "lucide-react";

const statusColors: Record<string, string> = {
  live: "bg-green-600",
  draft: "bg-slate-600",
  closed: "bg-blue-600",
};

const statusLabels: Record<string, string> = {
  live: "Live",
  draft: "Draft",
  closed: "Funded",
};

export default function OperatorProjects() {
  return (
    <DashboardLayout role="operator">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Projects</h1>
            <p className="text-slate-600">Manage your real estate investment projects</p>
          </div>
          <Link to="/operator/projects/create">
            <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
              <Plus className="w-5 h-5" />
              Create New Project
            </Button>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6">
          {operatorProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-slate-900 text-xl">{project.name}</h3>
                      <Badge className={statusColors[project.status]}>
                        {statusLabels[project.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600">
                      Created on {new Date(project.createdDate).toLocaleDateString()} • {project.investorCount} investors
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link to={`/operator/projects/edit/${project.id}`}>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="w-4 h-4" />
                      Preview
                    </Button>
                    <Button variant="outline" size="icon">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-6 mb-6">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Target Raise</p>
                    <p className="text-xl font-bold text-slate-900">${(project.targetRaise / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Amount Raised</p>
                    <p className="text-xl font-bold text-emerald-700">${(project.currentRaise / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Remaining</p>
                    <p className="text-xl font-bold text-blue-700">${((project.targetRaise - project.currentRaise) / 1000)}K</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Investors</p>
                    <p className="text-xl font-bold text-slate-900">{project.investorCount}</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Funding Progress</span>
                    <span className="font-semibold text-slate-900">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2.5" />
                </div>

                {project.status === "draft" && (
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm text-amber-900">
                      This project is in draft mode. Submit for admin approval to make it live.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
