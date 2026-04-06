import { Link, useLocation } from 'react-router-dom';
import {
  Zap, LayoutDashboard, Target, Activity, TrendingUp, FileText,
  Bell, Settings, Users, FolderKanban, BarChart3, ChevronLeft, ChevronRight,
  UserCog, ClipboardList, Flag, UserCheck, PieChart, Shield, ScrollText, LogOut, User
} from 'lucide-react';
import { User as UserType } from '@/types';
import { getInitials } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface SidebarProps {
  user: UserType;
  isOpen: boolean;
  onToggle: () => void;
  onLogout: () => void;
}

const individualNav = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/individual' },
  { icon: Target, label: 'My Goals', path: '/dashboard/individual/goals' },
  { icon: Activity, label: 'Activity Tracker', path: '/dashboard/individual/activity' },
  { icon: TrendingUp, label: 'Progress', path: '/dashboard/individual/progress' },
  { icon: FileText, label: 'Reports', path: '/dashboard/individual/reports' },
  { icon: Bell, label: 'Notifications', path: '/dashboard/individual/notifications' },
  { icon: User, label: 'Profile', path: '/dashboard/individual/profile' },
];

const organizationNav = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/organization' },
  { icon: Users, label: 'Team Members', path: '/dashboard/organization/team' },
  { icon: FolderKanban, label: 'Projects', path: '/dashboard/organization/projects' },
  { icon: Target, label: 'Goals & Impact', path: '/dashboard/organization/goals' },
  { icon: Activity, label: 'Contributions', path: '/dashboard/organization/contributions' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/organization/analytics' },
  { icon: FileText, label: 'Reports', path: '/dashboard/organization/reports' },
  { icon: Settings, label: 'Settings', path: '/dashboard/organization/settings' },
];

const managerNav = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/manager' },
  { icon: ClipboardList, label: 'Tasks', path: '/dashboard/manager/tasks' },
  { icon: Flag, label: 'Milestones', path: '/dashboard/manager/milestones' },
  { icon: UserCheck, label: 'Team Tracking', path: '/dashboard/manager/team' },
  { icon: TrendingUp, label: 'Project Progress', path: '/dashboard/manager/progress' },
  { icon: FileText, label: 'Reports', path: '/dashboard/manager/reports' },
  { icon: Bell, label: 'Notifications', path: '/dashboard/manager/notifications' },
];

const adminNav = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/admin' },
  { icon: Users, label: 'User Management', path: '/dashboard/admin/users' },
  { icon: UserCog, label: 'Role Management', path: '/dashboard/admin/roles' },
  { icon: FolderKanban, label: 'Project Control', path: '/dashboard/admin/projects' },
  { icon: PieChart, label: 'Impact Analytics', path: '/dashboard/admin/analytics' },
  { icon: FileText, label: 'Reports', path: '/dashboard/admin/reports' },
  { icon: Shield, label: 'System Settings', path: '/dashboard/admin/settings' },
  { icon: Bell, label: 'Notifications', path: '/dashboard/admin/notifications' },
  { icon: ScrollText, label: 'Activity Logs', path: '/dashboard/admin/logs' },
];

const navMap = {
  individual: individualNav,
  organization: organizationNav,
  manager: managerNav,
  admin: adminNav,
};

const roleLabel = {
  individual: 'Individual',
  organization: 'Organization',
  manager: 'Project Manager',
  admin: 'Administrator',
};

export default function Sidebar({ user, isOpen, onToggle, onLogout }: SidebarProps) {
  const location = useLocation();
  const navItems = navMap[user.role] || individualNav;

  return (
    <div className="h-full bg-[#0f172a] text-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        {isOpen && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 gradient-bg rounded-md flex items-center justify-center flex-shrink-0">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-base">Impactor</span>
          </div>
        )}
        {!isOpen && (
          <div className="w-7 h-7 gradient-bg rounded-md flex items-center justify-center mx-auto">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex-shrink-0 hidden lg:flex"
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* User Info */}
      {isOpen && (
        <div className="px-3 py-3 border-b border-white/10">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
            <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 text-xs font-bold">
              {getInitials(user.name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-gray-400 truncate">{roleLabel[user.role]}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto scrollbar-hide space-y-0.5">
        {navItems.map(item => {
          const isActive = location.pathname === item.path ||
            (item.path !== '/dashboard/' + user.role && location.pathname.startsWith(item.path));
          const isExactActive = location.pathname === item.path;
          const active = item.path.split('/').length > 3 ? isActive : isExactActive;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'sidebar-nav group',
                active
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/8',
                !isOpen && 'justify-center px-0'
              )}
              title={!isOpen ? item.label : undefined}
            >
              <item.icon className={`flex-shrink-0 ${isOpen ? 'w-4 h-4' : 'w-5 h-5'}`} />
              {isOpen && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-2 border-t border-white/10">
        <button
          onClick={onLogout}
          className={cn(
            'sidebar-nav w-full text-gray-400 hover:text-red-400 hover:bg-red-500/10',
            !isOpen && 'justify-center px-0'
          )}
          title={!isOpen ? 'Logout' : undefined}
        >
          <LogOut className={`flex-shrink-0 ${isOpen ? 'w-4 h-4' : 'w-5 h-5'}`} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}
