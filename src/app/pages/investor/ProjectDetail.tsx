import { useParams, useNavigate } from "react-router";
import { useState } from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { mockProjects } from "../../../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";
import { MapPin, TrendingUp, Calendar, Target, Sparkles, AlertCircle, FileText, CheckCircle2, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { toast } from "sonner";

const projectImages: Record<string, string> = {
  "downtown-austin-development": "https://images.unsplash.com/photo-1559081541-0ad6ca7415fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb3dudG93biUyMGF1c3RpbiUyMHRleGFzJTIwYnVpbGRpbmdzfGVufDF8fHx8MTc3MjU2NjYyMXww&ixlib=rb-4.1.0&q=80&w=1080",
  "phoenix-multifamily": "https://images.unsplash.com/photo-1648160670241-1d6f5e713996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9lbml4JTIwYXJpem9uYSUyMGFwYXJ0bWVudHN8ZW58MXx8fHwxNzcyNTY2NjIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "miami-beach-luxury": "https://images.unsplash.com/photo-1572995534387-eba6a5693493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWFtaSUyMGJlYWNoJTIwZmxvcmlkYSUyMG9jZWFufGVufDF8fHx8MTc3MjU2NjYyMnww&ixlib=rb-4.1.0&q=80&w=1080",
  "denver-multifamily": "https://images.unsplash.com/photo-1663786364368-8f9b133fcc45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW52ZXIlMjBjb2xvcmFkbyUyMGJ1aWxkaW5nc3xlbnwxfHx8fDE3NzI1NjY2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "nashville-development": "https://images.unsplash.com/photo-1698323344362-d6233034fa4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNodmlsbGUlMjB0ZW5uZXNzZWUlMjBkb3dudG93bnxlbnwxfHx8fDE3NzI1NjY2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "seattle-apartment": "https://images.unsplash.com/photo-1707901625904-a3d2a30777f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWF0dGxlJTIwd2FzaGluZ3RvbiUyMGFwYXJ0bWVudHN8ZW58MXx8fHwxNzcyNTY2NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
};

export default function InvestorProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [investDialogOpen, setInvestDialogOpen] = useState(false);
  const [units, setUnits] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const project = mockProjects.find(p => p.id === id);

  if (!project) {
    return (
      <DashboardLayout role="investor">
        <div className="p-8">
          <p>Project not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const imgUrl = projectImages[project.image];
  const totalInvestment = units * project.investmentPerUnit;
  const projectedReturn = (totalInvestment * project.projectedROI) / 100;

  const handleInvest = () => {
    toast.success("Investment submitted successfully!", {
      description: `You've invested $${totalInvestment.toLocaleString()} in ${project.title}`,
    });
    setInvestDialogOpen(false);
    setTimeout(() => navigate("/investor/investments"), 1500);
  };

  return (
    <DashboardLayout role="investor">
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="outline" size="sm" onClick={() => navigate("/investor/opportunities")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Opportunities
          </Button>
        </div>

        {/* Hero Section */}
        <div className="relative h-96 rounded-2xl overflow-hidden">
          <ImageWithFallback
            src={imgUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="bg-white/90 text-slate-900 backdrop-blur-sm">{project.type}</Badge>
                  <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 gap-1">
                    <Sparkles className="w-3 h-3" />
                    AI Score {project.aiScore}/10
                  </Badge>
                </div>
                <h1 className="text-4xl font-bold mb-3">{project.title}</h1>
                <div className="flex items-center gap-4 text-white/90">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {project.location}
                  </span>
                  <span>•</span>
                  <span>{project.operator}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Investment Progress</CardTitle>
                  <span className="text-sm font-semibold text-slate-900">{project.fundingProgress}% Funded</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={project.fundingProgress} className="h-3" />
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-slate-900">${(project.currentRaise / 1000)}K</p>
                    <p className="text-sm text-slate-600">Raised</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">${(project.targetRaise / 1000)}K</p>
                    <p className="text-sm text-slate-600">Target</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{Math.floor(project.currentRaise / project.investmentPerUnit)}</p>
                    <p className="text-sm text-slate-600">Investors</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Project Description</h3>
                      <p className="text-slate-600 leading-relaxed">{project.description}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <h3 className="font-semibold text-slate-900 mb-3">Operator Profile</h3>
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-xl font-bold text-white">{project.operatorAvatar}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">{project.operator}</h4>
                          <p className="text-sm text-slate-600 mt-1">8 years experience • 15 completed projects • $42M total raised</p>
                          <p className="text-sm text-slate-600 mt-2">Specializing in mixed-use developments and multifamily acquisitions across high-growth markets.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financials" className="mt-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Projected ROI</p>
                          <p className="text-2xl font-bold text-emerald-700">{project.projectedROI}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Projected IRR</p>
                          <p className="text-2xl font-bold text-slate-900">{project.projectedIRR}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Investment per Unit</p>
                          <p className="text-2xl font-bold text-slate-900">${project.investmentPerUnit.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Timeline</p>
                          <p className="text-2xl font-bold text-slate-900">{project.timeline}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Exit Strategy</p>
                          <p className="text-lg font-semibold text-slate-900">{project.exitStrategy}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Minimum Investment</p>
                          <p className="text-2xl font-bold text-slate-900">${project.minInvestment.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="mt-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      {["Offering Memorandum", "Financial Projections", "Market Analysis", "Operating Agreement", "Subscription Agreement"].map((doc) => (
                        <div key={doc} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-slate-600" />
                            <span className="font-medium text-slate-900">{doc}</span>
                          </div>
                          <Button variant="ghost" size="sm">Download</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="mt-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-6">
                      {[
                        { phase: "Fundraising", status: "In Progress", date: "Q1 2026", completed: false },
                        { phase: "Acquisition Close", status: "Pending", date: "Q2 2026", completed: false },
                        { phase: "Construction Start", status: "Pending", date: "Q2 2026", completed: false },
                        { phase: "Completion", status: "Scheduled", date: "Q4 2027", completed: false },
                        { phase: "Exit/Refinance", status: "Scheduled", date: "Q1 2028", completed: false },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.completed ? "bg-green-100" : "bg-slate-100"}`}>
                            {item.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-green-700" />
                            ) : (
                              <Calendar className="w-5 h-5 text-slate-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-900">{item.phase}</h4>
                            <p className="text-sm text-slate-600 mt-1">{item.status} • {item.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ai-analysis" className="mt-6">
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-blue-700" />
                      <CardTitle className="text-blue-900">AI Risk & Opportunity Analysis</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-white rounded-lg p-5 border border-blue-100">
                      <h4 className="font-semibold text-slate-900 mb-3">Executive Summary</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        This project scores 8.2/10 on our AI analysis. The downtown Austin location benefits from strong population growth (+15% over 5 years) and limited new supply. The operator has a proven track record with similar mixed-use developments. Primary risks include construction timeline uncertainties and market rate sensitivity.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-5 border border-emerald-100">
                      <h4 className="font-semibold text-emerald-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Strengths
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700">
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>Prime downtown location with strong job growth and limited supply</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>Experienced operator with 93% success rate on similar projects</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>Strong pre-leasing interest from anchor retail tenants</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-lg p-5 border border-orange-100">
                      <h4 className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Risk Considerations
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700">
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-1">•</span>
                          <span>Construction delays could impact timeline and returns</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-1">•</span>
                          <span>Market rate sensitivity if economic conditions shift</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-1">•</span>
                          <span>Moderate exposure to interest rate fluctuations</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-lg p-5 border border-blue-100">
                      <h4 className="font-semibold text-slate-900 mb-3">Market Outlook</h4>
                      <p className="text-sm text-slate-700">
                        Austin's real estate market remains strong with continued population influx and tech sector growth. Comparable mixed-use projects in the area have achieved 22-26% ROI over similar timeframes.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Investment Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Min. Investment</span>
                    <span className="font-semibold text-slate-900">${project.minInvestment.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Per Unit</span>
                    <span className="font-semibold text-slate-900">${project.investmentPerUnit.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Projected ROI</span>
                    <span className="font-semibold text-emerald-700">{project.projectedROI}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Timeline</span>
                    <span className="font-semibold text-slate-900">{project.timeline}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Risk Rating</span>
                    <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-200">
                      {project.riskRating}
                    </Badge>
                  </div>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12" onClick={() => setInvestDialogOpen(true)}>
                  Invest Now
                </Button>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-2">
                  <p className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Investments are subject to approval and KYC verification</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Funds will be held in escrow until project closes</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Investment Dialog */}
      <Dialog open={investDialogOpen} onOpenChange={setInvestDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Invest in {project.title}</DialogTitle>
            <DialogDescription>
              Select your investment amount and confirm your commitment
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="units">Number of Units</Label>
              <Input
                id="units"
                type="number"
                min={1}
                value={units}
                onChange={(e) => setUnits(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <p className="text-xs text-slate-500">
                ${project.investmentPerUnit.toLocaleString()} per unit
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Units</span>
                <span className="font-semibold text-slate-900">{units}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Investment Amount</span>
                <span className="font-semibold text-slate-900">${totalInvestment.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <span className="text-sm text-slate-600">Projected Return</span>
                <span className="font-semibold text-emerald-700">+${projectedReturn.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-900">
                Your funds will be held in a secure escrow account until the project closes. You'll receive confirmation within 24 hours.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
              />
              <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
                I have read and agree to the subscription agreement and acknowledge the risks associated with this investment
              </label>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setInvestDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={handleInvest}
                disabled={!agreedToTerms}
              >
                Confirm Investment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
