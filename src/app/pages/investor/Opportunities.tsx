import { DashboardLayout } from "../../components/DashboardLayout";
import { ProjectCard } from "../../components/ProjectCard";
import { mockProjects } from "../../../data/mockData";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Badge } from "../../components/ui/badge";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function InvestorOpportunities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    const matchesRisk = riskFilter === "all" || project.riskRating === riskFilter;
    const isLive = project.status === "live";
    
    return matchesSearch && matchesType && matchesRisk && isLive;
  });

  return (
    <DashboardLayout role="investor">
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Investment Opportunities</h1>
            <p className="text-slate-600">Discover vetted real estate projects from trusted operators</p>
          </div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-4 py-2 text-sm">
            {filteredProjects.length} opportunities available
          </Badge>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Search by location or project name..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Project Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="BRRRR">BRRRR</SelectItem>
                <SelectItem value="Flip">Flip</SelectItem>
                <SelectItem value="Multifamily">Multifamily</SelectItem>
              </SelectContent>
            </Select>

            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Low-Medium">Low-Medium</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Medium-High">Medium-High</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              operator={project.operator}
              location={project.location}
              type={project.type}
              fundingProgress={project.fundingProgress}
              targetRaise={project.targetRaise}
              currentRaise={project.currentRaise}
              projectedROI={project.projectedROI}
              riskRating={project.riskRating}
              minInvestment={project.minInvestment}
              aiScore={project.aiScore}
              image={project.image}
              imageUrl=""
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No projects found</h3>
            <p className="text-slate-600">Try adjusting your filters to see more opportunities</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
