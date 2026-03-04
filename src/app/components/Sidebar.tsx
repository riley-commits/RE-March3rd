import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  TrendingUp,
  Briefcase,
  MessageSquare,
  User,
  Building2,
  Users,
  BarChart3,
  ClipboardList,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  role: "investor" | "operator" | "admin";
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const investorLinks = [
    { path: "/investor/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/investor/opportunities", icon: TrendingUp, label: "Opportunities" },
    { path: "/investor/investments", icon: Briefcase, label: "My Investments" },
    { path: "/investor/messages", icon: MessageSquare, label: "Messages" },
    { path: "/investor/profile", icon: User, label: "Profile" },
  ];

  const operatorLinks = [
    { path: "/operator/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/operator/projects", icon: Building2, label: "My Projects" },
    { path: "/operator/investors", icon: Users, label: "Investors" },
    { path: "/operator/messages", icon: MessageSquare, label: "Messages" },
  ];

  const adminLinks = [
    { path: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/admin/users", icon: Users, label: "Users" },
    { path: "/admin/projects", icon: Building2, label: "Projects" },
    { path: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  ];

  const links =
    role === "investor"
      ? investorLinks
      : role === "operator"
      ? operatorLinks
      : adminLinks;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-slate-900">RE Investor Hub</h1>
            <p className="text-xs text-slate-500 capitalize">{role} Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-slate-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">
              {role === "investor"
                ? "Sarah Johnson"
                : role === "operator"
                ? "David Williams"
                : "Admin User"}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {role === "investor"
                ? "sarah.j@email.com"
                : role === "operator"
                ? "david.w@skyline.com"
                : "admin@reihub.com"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
