import { createBrowserRouter } from "react-router";
import RoleSelection from "./pages/RoleSelection";
import InvestorLogin from "./pages/investor/Login";
import InvestorDashboard from "./pages/investor/Dashboard";
import InvestorOpportunities from "./pages/investor/Opportunities";
import InvestorProjectDetail from "./pages/investor/ProjectDetail";
import InvestorMyInvestments from "./pages/investor/MyInvestments";
import InvestorMessages from "./pages/investor/Messages";
import InvestorProfile from "./pages/investor/Profile";
import OperatorLogin from "./pages/operator/Login";
import OperatorDashboard from "./pages/operator/Dashboard";
import OperatorProjects from "./pages/operator/MyProjects";
import OperatorCreateProject from "./pages/operator/CreateProject";
import OperatorInvestors from "./pages/operator/Investors";
import OperatorMessages from "./pages/operator/Messages";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminProjects from "./pages/admin/Projects";
import AdminAnalytics from "./pages/admin/Analytics";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RoleSelection,
  },
  {
    path: "/investor/login",
    Component: InvestorLogin,
  },
  {
    path: "/investor/dashboard",
    Component: InvestorDashboard,
  },
  {
    path: "/investor/opportunities",
    Component: InvestorOpportunities,
  },
  {
    path: "/investor/opportunities/:id",
    Component: InvestorProjectDetail,
  },
  {
    path: "/investor/investments",
    Component: InvestorMyInvestments,
  },
  {
    path: "/investor/messages",
    Component: InvestorMessages,
  },
  {
    path: "/investor/profile",
    Component: InvestorProfile,
  },
  {
    path: "/operator/login",
    Component: OperatorLogin,
  },
  {
    path: "/operator/dashboard",
    Component: OperatorDashboard,
  },
  {
    path: "/operator/projects",
    Component: OperatorProjects,
  },
  {
    path: "/operator/projects/create",
    Component: OperatorCreateProject,
  },
  {
    path: "/operator/projects/edit/:id",
    Component: OperatorCreateProject,
  },
  {
    path: "/operator/investors",
    Component: OperatorInvestors,
  },
  {
    path: "/operator/messages",
    Component: OperatorMessages,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/admin/users",
    Component: AdminUsers,
  },
  {
    path: "/admin/projects",
    Component: AdminProjects,
  },
  {
    path: "/admin/analytics",
    Component: AdminAnalytics,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
