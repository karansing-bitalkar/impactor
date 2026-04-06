import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Careers from "./pages/Careers";
import HelpCenter from "./pages/HelpCenter";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

// Individual Dashboard
import IndividualOverview from "./pages/dashboard/individual/Overview";
import Goals from "./pages/dashboard/individual/Goals";
import ActivityTracker from "./pages/dashboard/individual/Activity";
import Progress from "./pages/dashboard/individual/Progress";
import IndividualReports from "./pages/dashboard/individual/Reports";
import IndividualNotifications from "./pages/dashboard/individual/Notifications";
import Profile from "./pages/dashboard/individual/Profile";

// Organization Dashboard
import OrganizationOverview from "./pages/dashboard/organization/Overview";
import TeamMembers from "./pages/dashboard/organization/TeamMembers";
import OrgProjects from "./pages/dashboard/organization/Projects";
import GoalsImpact from "./pages/dashboard/organization/GoalsImpact";
import Contributions from "./pages/dashboard/organization/Contributions";
import OrgAnalytics from "./pages/dashboard/organization/Analytics";
import OrgReports from "./pages/dashboard/organization/Reports";
import OrgSettings from "./pages/dashboard/organization/Settings";

// Manager Dashboard
import ManagerOverview from "./pages/dashboard/manager/Overview";
import Tasks from "./pages/dashboard/manager/Tasks";
import Milestones from "./pages/dashboard/manager/Milestones";
import TeamTracking from "./pages/dashboard/manager/TeamTracking";
import ProjectProgress from "./pages/dashboard/manager/ProjectProgress";
import ManagerReports from "./pages/dashboard/manager/Reports";
import ManagerNotifications from "./pages/dashboard/manager/Notifications";

// Admin Dashboard
import AdminOverview from "./pages/dashboard/admin/Overview";
import UserManagement from "./pages/dashboard/admin/UserManagement";
import RoleManagement from "./pages/dashboard/admin/RoleManagement";
import ProjectControl from "./pages/dashboard/admin/ProjectControl";
import ImpactAnalytics from "./pages/dashboard/admin/ImpactAnalytics";
import AdminReports from "./pages/dashboard/admin/Reports";
import SystemSettings from "./pages/dashboard/admin/SystemSettings";
import AdminNotifications from "./pages/dashboard/admin/Notifications";
import ActivityLogs from "./pages/dashboard/admin/ActivityLogs";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/blog" element={<Blog />} />

          {/* Individual Dashboard */}
          <Route path="/dashboard/individual" element={<IndividualOverview />} />
          <Route path="/dashboard/individual/goals" element={<Goals />} />
          <Route path="/dashboard/individual/activity" element={<ActivityTracker />} />
          <Route path="/dashboard/individual/progress" element={<Progress />} />
          <Route path="/dashboard/individual/reports" element={<IndividualReports />} />
          <Route path="/dashboard/individual/notifications" element={<IndividualNotifications />} />
          <Route path="/dashboard/individual/profile" element={<Profile />} />

          {/* Organization Dashboard */}
          <Route path="/dashboard/organization" element={<OrganizationOverview />} />
          <Route path="/dashboard/organization/team" element={<TeamMembers />} />
          <Route path="/dashboard/organization/projects" element={<OrgProjects />} />
          <Route path="/dashboard/organization/goals" element={<GoalsImpact />} />
          <Route path="/dashboard/organization/contributions" element={<Contributions />} />
          <Route path="/dashboard/organization/analytics" element={<OrgAnalytics />} />
          <Route path="/dashboard/organization/reports" element={<OrgReports />} />
          <Route path="/dashboard/organization/settings" element={<OrgSettings />} />

          {/* Manager Dashboard */}
          <Route path="/dashboard/manager" element={<ManagerOverview />} />
          <Route path="/dashboard/manager/tasks" element={<Tasks />} />
          <Route path="/dashboard/manager/milestones" element={<Milestones />} />
          <Route path="/dashboard/manager/team" element={<TeamTracking />} />
          <Route path="/dashboard/manager/progress" element={<ProjectProgress />} />
          <Route path="/dashboard/manager/reports" element={<ManagerReports />} />
          <Route path="/dashboard/manager/notifications" element={<ManagerNotifications />} />

          {/* Admin Dashboard */}
          <Route path="/dashboard/admin" element={<AdminOverview />} />
          <Route path="/dashboard/admin/users" element={<UserManagement />} />
          <Route path="/dashboard/admin/roles" element={<RoleManagement />} />
          <Route path="/dashboard/admin/projects" element={<ProjectControl />} />
          <Route path="/dashboard/admin/analytics" element={<ImpactAnalytics />} />
          <Route path="/dashboard/admin/reports" element={<AdminReports />} />
          <Route path="/dashboard/admin/settings" element={<SystemSettings />} />
          <Route path="/dashboard/admin/notifications" element={<AdminNotifications />} />
          <Route path="/dashboard/admin/logs" element={<ActivityLogs />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
