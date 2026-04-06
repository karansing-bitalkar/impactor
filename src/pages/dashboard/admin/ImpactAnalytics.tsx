import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import StatsCard from '@/components/features/StatsCard';
import { SimpleBarChart, SimpleLineChart, SimpleDonutChart } from '@/components/features/SimpleChart';
import { analyticsData } from '@/lib/mockData';
import { TrendingUp, Users, Target, Award } from 'lucide-react';

export default function ImpactAnalytics() {
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));
  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));
  const taskData = analyticsData.taskCompletion.map(d => ({ label: d.week, value: d.rate }));
  const donutData = analyticsData.categoryBreakdown.map((d, i) => ({
    name: d.name, value: d.value,
    color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i],
  }));

  return (
    <DashboardLayout>
      <PageHeader title="Impact Analytics" description="Platform-wide impact metrics and performance insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Platform Impact Score" value="88.4" change="+6.2 this month" trend="up" icon={Award} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Goal Success Rate" value="78%" change="+4% vs Q4" trend="up" icon={Target} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="Active Users (DAU)" value="1,847" change="+12% MoM" trend="up" icon={Users} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Avg. Impact Growth" value="+5.8pts" change="Per user/month" trend="up" icon={TrendingUp} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SimpleLineChart data={impactData} title="Platform Impact Score — 7 Month Trend" color="#3b82f6" />
        </div>
        <SimpleDonutChart data={donutData} title="Goals by Category" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SimpleBarChart data={barData} title="Monthly Goals: Completed vs Created" color1="#3b82f6" color2="#10b981" />
        <SimpleBarChart data={taskData} title="Weekly Task Completion Rate (%)" color1="#8b5cf6" />
      </div>

      {/* Top Performing Areas */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-display font-semibold text-gray-900 mb-5">Top Performing Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { metric: 'User Retention', value: '94.2%', change: '+2.1%', desc: 'Monthly user retention rate' },
            { metric: 'Goal Completion', value: '78.4%', change: '+4.2%', desc: 'Goals completed on time' },
            { metric: 'Team Engagement', value: '86.0%', change: '+8.5%', desc: 'Weekly active team members' },
            { metric: 'Feature Adoption', value: '72.3%', change: '+5.7%', desc: 'New feature adoption rate' },
            { metric: 'Support CSAT', value: '4.8/5', change: '+0.2', desc: 'Customer satisfaction score' },
            { metric: 'NPS Score', value: '+67', change: '+8 pts', desc: 'Net Promoter Score' },
          ].map((m, i) => (
            <div key={i} className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">{m.desc}</p>
              <p className="text-xl font-display font-bold gradient-text">{m.value}</p>
              <p className="text-sm font-medium text-gray-700 mt-0.5">{m.metric}</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">{m.change} vs last month</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
