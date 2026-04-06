import { Users, FolderKanban, Target, Activity, Shield, TrendingUp, ArrowUpRight } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatsCard from '@/components/features/StatsCard';
import PageHeader from '@/components/features/PageHeader';
import { SimpleBarChart, SimpleLineChart, SimpleDonutChart } from '@/components/features/SimpleChart';
import { mockProjects, analyticsData, mockTeamMembers } from '@/lib/mockData';
import { Link } from 'react-router-dom';
import { getAllUsers } from '@/lib/auth';
import Badge from '@/components/features/Badge';
import { getInitials } from '@/lib/utils';

export default function AdminOverview() {
  const allUsers = getAllUsers();
  const donutData = [
    { name: 'Individual', value: 40, color: '#3b82f6' },
    { name: 'Organization', value: 30, color: '#8b5cf6' },
    { name: 'Manager', value: 20, color: '#10b981' },
    { name: 'Admin', value: 10, color: '#f59e0b' },
  ];
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));
  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));

  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Dashboard"
        description="System-wide overview and platform management"
        action={
          <Link to="/dashboard/admin/users" className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Users className="w-4 h-4" /> Manage Users
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Users" value={allUsers.length + 126} change="+23 this week" trend="up" icon={Users} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Active Projects" value={mockProjects.filter(p => p.status === 'active').length} change="All on track" trend="up" icon={FolderKanban} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Platform Health" value="99.8%" change="Uptime SLA" trend="up" icon={Shield} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="Daily Active" value="1,847" change="+5% vs yesterday" trend="up" icon={Activity} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SimpleBarChart data={barData} title="Platform Goals: Completed vs Created" color1="#3b82f6" color2="#8b5cf6" />
        </div>
        <SimpleDonutChart data={donutData} title="Users by Role" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Recent Users</h3>
            <Link to="/dashboard/admin/users" className="text-xs text-blue-600 flex items-center gap-1">View all <ArrowUpRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-3">
            {allUsers.map(u => (
              <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50">
                <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{getInitials(u.name)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{u.name}</p>
                  <p className="text-xs text-gray-400">{u.email}</p>
                </div>
                <Badge label={u.role} />
              </div>
            ))}
          </div>
        </div>

        {/* System Metrics */}
        <div className="space-y-4">
          <SimpleLineChart data={impactData} title="Platform Impact Score Trend" color="#3b82f6" />
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-display font-semibold text-gray-900 mb-3">System Health</h3>
            {[
              { label: 'API Response Time', value: '142ms', status: 'good' },
              { label: 'Database Performance', value: '99.9%', status: 'good' },
              { label: 'Storage Used', value: '2.4 TB / 10 TB', status: 'good' },
              { label: 'Active Sessions', value: '1,847', status: 'good' },
            ].map((m, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-600">{m.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{m.value}</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
