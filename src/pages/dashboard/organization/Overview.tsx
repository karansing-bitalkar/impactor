import { Users, FolderKanban, Target, TrendingUp, ArrowUpRight, Activity } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatsCard from '@/components/features/StatsCard';
import PageHeader from '@/components/features/PageHeader';
import ProgressBar from '@/components/features/ProgressBar';
import Badge from '@/components/features/Badge';
import { SimpleBarChart, SimpleDonutChart } from '@/components/features/SimpleChart';
import { mockProjects, mockTeamMembers, analyticsData } from '@/lib/mockData';
import { Link } from 'react-router-dom';
import { getInitials } from '@/lib/utils';

export default function OrganizationOverview() {
  const donutData = [
    { name: 'Active', value: 60, color: '#3b82f6' },
    { name: 'Completed', value: 25, color: '#10b981' },
    { name: 'Planning', value: 15, color: '#8b5cf6' },
  ];
  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));

  return (
    <DashboardLayout>
      <PageHeader
        title="Organization Dashboard"
        description="Overview of Apex Solutions Inc. performance and impact"
        action={
          <Link to="/dashboard/organization/projects" className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <FolderKanban className="w-4 h-4" /> New Project
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Team Members" value={mockTeamMembers.length} change="+2 this month" trend="up" icon={Users} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Active Projects" value={mockProjects.filter(p => p.status === 'active').length} change="On track" trend="up" icon={FolderKanban} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Goals Achieved" value="62%" change="+8% vs Q4" trend="up" icon={Target} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="Team Impact" value="4.2K pts" change="+340 this week" trend="up" icon={TrendingUp} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SimpleBarChart data={barData} title="Team Goals: Completed vs Created" color1="#3b82f6" color2="#8b5cf6" />
        </div>
        <SimpleDonutChart data={donutData} title="Project Status Mix" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Active Projects</h3>
            <Link to="/dashboard/organization/projects" className="text-xs text-blue-600 font-medium flex items-center gap-1">View all <ArrowUpRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-4">
            {mockProjects.slice(0, 3).map(p => (
              <div key={p.id} className="p-3 rounded-xl bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{p.name}</p>
                  <Badge label={p.status} type="status" />
                </div>
                <ProgressBar value={p.progress} showLabel color="gradient-bg" />
                <p className="text-xs text-gray-400 mt-1">{p.members} members · Due {p.endDate}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Top Contributors</h3>
            <Link to="/dashboard/organization/team" className="text-xs text-blue-600 font-medium flex items-center gap-1">View all <ArrowUpRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-3">
            {mockTeamMembers.slice(0, 5).map((m, i) => (
              <div key={m.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50">
                <span className="text-sm font-bold text-gray-400 w-5">#{i + 1}</span>
                <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {getInitials(m.name)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{m.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{m.role}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                  <Activity className="w-3 h-3" />{(Math.random() * 50 + 50).toFixed(0)} pts
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
