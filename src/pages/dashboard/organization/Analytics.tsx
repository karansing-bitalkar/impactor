import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import StatsCard from '@/components/features/StatsCard';
import { SimpleBarChart, SimpleLineChart, SimpleDonutChart } from '@/components/features/SimpleChart';
import { analyticsData } from '@/lib/mockData';
import { BarChart3, TrendingUp, Users, Target } from 'lucide-react';

export default function OrgAnalytics() {
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));
  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));
  const taskData = analyticsData.taskCompletion.map(d => ({ label: d.week, value: d.rate }));
  const donutData = analyticsData.categoryBreakdown.map((d, i) => ({
    name: d.name,
    value: d.value,
    color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i],
  }));

  return (
    <DashboardLayout>
      <PageHeader title="Analytics" description="Organization-wide performance insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Goal Success Rate" value="78%" change="+6% vs Q4" trend="up" icon={Target} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Team Velocity" value="12.4" change="+2.1 pts" trend="up" icon={TrendingUp} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="Active Users" value="18/21" change="86% engagement" trend="up" icon={Users} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Reports Generated" value="42" change="This quarter" trend="neutral" icon={BarChart3} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2"><SimpleLineChart data={impactData} title="Organization Impact Score Trend" color="#3b82f6" /></div>
        <SimpleDonutChart data={donutData} title="Goal Category Breakdown" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleBarChart data={barData} title="Monthly Goal Completion" color1="#3b82f6" color2="#10b981" />
        <SimpleBarChart data={taskData} title="Weekly Task Completion Rate (%)" color1="#8b5cf6" />
      </div>
    </DashboardLayout>
  );
}
