import { useParams, useNavigate } from "react-router";
import { useState } from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { toast } from "sonner";
import { ArrowLeft, Upload } from "lucide-react";

export default function OperatorCreateProject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    propertyType: "",
    targetRaise: "",
    investmentPerUnit: "",
    timeline: "",
    description: "",
    projectedROI: "",
    riskProfile: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(isEditing ? "Project updated successfully!" : "Project created and submitted for approval!");
    setTimeout(() => navigate("/operator/projects"), 1500);
  };

  return (
    <DashboardLayout role="operator">
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => navigate("/operator/projects")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {isEditing ? "Edit Project" : "Create New Project"}
          </h1>
          <p className="text-slate-600">
            {isEditing ? "Update your project details" : "List a new investment opportunity"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Project Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Downtown Austin Mixed-Use Development"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <Input
                        id="location"
                        placeholder="e.g., Austin, TX"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="propertyType">Property Type *</Label>
                      <Select value={formData.propertyType} onValueChange={(value) => setFormData({ ...formData, propertyType: value })}>
                        <SelectTrigger id="propertyType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Development">Development</SelectItem>
                          <SelectItem value="BRRRR">BRRRR</SelectItem>
                          <SelectItem value="Flip">Flip</SelectItem>
                          <SelectItem value="Multifamily">Multifamily</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Project Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Provide a detailed description of the project, its features, and investment highlights..."
                      rows={6}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Financial Terms</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="targetRaise">Total Target Raise ($) *</Label>
                      <Input
                        id="targetRaise"
                        type="number"
                        placeholder="e.g., 2500000"
                        value={formData.targetRaise}
                        onChange={(e) => setFormData({ ...formData, targetRaise: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="investmentPerUnit">Investment Per Unit ($) *</Label>
                      <Input
                        id="investmentPerUnit"
                        type="number"
                        placeholder="e.g., 25000"
                        value={formData.investmentPerUnit}
                        onChange={(e) => setFormData({ ...formData, investmentPerUnit: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="projectedROI">Projected ROI (%) *</Label>
                      <Input
                        id="projectedROI"
                        type="number"
                        step="0.1"
                        placeholder="e.g., 24.5"
                        value={formData.projectedROI}
                        onChange={(e) => setFormData({ ...formData, projectedROI: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeline">Expected Timeline *</Label>
                      <Input
                        id="timeline"
                        placeholder="e.g., 24-36 months"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="riskProfile">Risk Profile *</Label>
                    <Select value={formData.riskProfile} onValueChange={(value) => setFormData({ ...formData, riskProfile: value })}>
                      <SelectTrigger id="riskProfile">
                        <SelectValue placeholder="Select risk level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Low-Medium">Low-Medium</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Medium-High">Medium-High</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Media & Documents</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Project Images</Label>
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors cursor-pointer">
                      <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                      <p className="text-sm font-medium text-slate-900 mb-1">Upload project images</p>
                      <p className="text-xs text-slate-500">PNG, JPG up to 10MB each</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Financial Documents</Label>
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors cursor-pointer">
                      <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                      <p className="text-sm font-medium text-slate-900 mb-1">Upload financial projections</p>
                      <p className="text-xs text-slate-500">PDF files up to 25MB</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Publishing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2">Review Process</h4>
                    <p className="text-xs text-blue-800">
                      Your project will be reviewed by our admin team before going live. This typically takes 2-3 business days.
                    </p>
                  </div>

                  <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 h-11">
                    {isEditing ? "Update Project" : "Submit for Approval"}
                  </Button>

                  <Button type="button" variant="outline" className="w-full">
                    Save as Draft
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tips</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-slate-600 space-y-2">
                  <p>• Use high-quality images to showcase your project</p>
                  <p>• Be transparent about risks and timeline</p>
                  <p>• Include detailed financial projections</p>
                  <p>• Highlight your track record and experience</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
