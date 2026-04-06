import { Target, Activity, TrendingUp, Award, CheckCircle2, Clock, ArrowUpRight } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatsCard from '@/components/features/StatsCard';
import PageHeader from '@/components/features/PageHeader';
import ProgressBar from '@/components/features/ProgressBar';
import Badge from '@/components/features/Badge';
import { SimpleBarChart, SimpleLineChart } from '@/components/features/SimpleChart';
import { mockGoals, mockActivities, analyticsData } from '@/lib/mockData';
import { getCurrentUser } from '@/lib/auth';
import { formatDate } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function IndividualOverview() {
  const user = getCurrentUser();
  const recentGoals = mockGoals.slice(0, 4);
  const recentActivities = mockActivities.slice(0, 4);

  const chartData = analyticsData.goalsOverTime.map(d => ({
    label: d.month,
    value: d.completed,
    value2: d.created,
  }));

  const impactData = analyticsData.impactScore.map(d => ({
    label: d.month,
    value: d.score,
  }));

  return (
    <DashboardLayout>
      <PageHeader
        title={`Good morning, ${user?.name?.split(' ')[0]} 👋`}
        description="Here's your impact summary for today"
        action={
          <Link to="/dashboard/individual/goals" className="px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Target className="w-4 h-4" /> Add Goal
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Active Goals" value="8" change="+2 this month" trend="up" icon={Target} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Completed" value="6" change="+3 vs last month" trend="up" icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="Impact Score" value="88" change="+5 pts" trend="up" icon={Award} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Streak Days" value="12" change="Personal best!" trend="up" icon={Activity} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SimpleBarChart data={chartData} title="Goals: Completed vs Created (Monthly)" color1="#3b82f6" color2="#8b5cf6" />
        </div>
        <div>
          <SimpleLineChart data={impactData} title="Impact Score Trend" color="#8b5cf6" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Goals */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Active Goals</h3>
            <Link to="/dashboard/individual/goals" className="text-xs text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentGoals.map(goal => (
              <div key={goal.id} className="p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{goal.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Due {formatDate(goal.dueDate)}</p>
                  </div>
                  <Badge label={goal.priority} type="priority" />
                </div>
                <ProgressBar value={goal.progress} showLabel size="sm" color="gradient-bg" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Recent Activity</h3>
            <Link to="/dashboard/individual/activity" className="text-xs text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentActivities.map(act => (
              <div key={act.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{act.type}</p>
                  <p className="text-xs text-gray-500 truncate">{act.description}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-semibold text-emerald-600">+{act.impact}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1 justify-end"><Clock className="w-3 h-3" />{act.duration}m</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
