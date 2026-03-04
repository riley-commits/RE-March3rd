import { Link } from "react-router";
import { TrendingUp, Building2, Shield, Sparkles } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function RoleSelection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Real Estate Investor Hub</h1>
              <p className="text-sm text-slate-600">AI-Enhanced Investment Platform</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Professional Real Estate Investment Platform
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Connect investors with vetted real estate operators. Powered by AI insights for smarter investment decisions.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-3 gap-8 mb-12">
          <Card className="hover:shadow-lg transition-shadow border-2 hover:border-blue-200">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Investor Portal</h3>
              <p className="text-slate-600 mb-6 min-h-[60px]">
                Browse vetted real estate deals, track your portfolio, and access AI-powered investment insights.
              </p>
              <Link to="/investor/login">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Sign in as Investor
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-2 hover:border-emerald-200">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Operator Portal</h3>
              <p className="text-slate-600 mb-6 min-h-[60px]">
                List your projects, manage fundraising, and communicate with your investor network.
              </p>
              <Link to="/operator/login">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Sign in as Operator
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-2 hover:border-purple-200">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Admin Portal</h3>
              <p className="text-slate-600 mb-6 min-h-[60px]">
                Platform oversight, user management, project approvals, and analytics dashboard.
              </p>
              <Link to="/admin/dashboard">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Admin Access
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200">
          <div className="grid grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-2">$47M+</div>
              <div className="text-sm text-slate-600">Capital Raised</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-2">250+</div>
              <div className="text-sm text-slate-600">Active Investors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-2">42</div>
              <div className="text-sm text-slate-600">Funded Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-2">98%</div>
              <div className="text-sm text-slate-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
