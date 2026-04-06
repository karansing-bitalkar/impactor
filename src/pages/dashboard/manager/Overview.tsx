import { ClipboardList, Flag, Users, TrendingUp, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatsCard from '@/components/features/StatsCard';
import PageHeader from '@/components/features/PageHeader';
import ProgressBar from '@/components/features/ProgressBar';
import Badge from '@/components/features/Badge';
import { SimpleBarChart, SimpleLineChart } from '@/components/features/SimpleChart';
import { mockTasks, mockMilestones, mockProjects, analyticsData } from '@/lib/mockData';
import { Link } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';

export default function ManagerOverview() {
  const user = getCurrentUser();
  const taskData = analyticsData.taskCompletion.map(d => ({ label: d.week, value: d.rate }));
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));

  const todoTasks = mockTasks.filter(t => t.status === 'todo').length;
  const inProgressTasks = mockTasks.filter(t => t.status === 'in_progress').length;
  const doneTasks = mockTasks.filter(t => t.status === 'done').length;
  const completedMilestones = mockMilestones.filter(m => m.status === 'completed').length;

  return (
    <DashboardLayout>
      <PageHeader
        title={`Project Manager Dashboard`}
        description={`Managing ${mockProjects.length} projects across ${mockTasks.length} tasks`}
        action={
          <Link to="/dashboard/manager/tasks" className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <ClipboardList className="w-4 h-4" /> Add Task
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tasks" value={mockTasks.length} change={`${doneTasks} done`} trend="up" icon={ClipboardList} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="In Progress" value={inProgressTasks} change="Active now" trend="neutral" icon={TrendingUp} iconColor="text-amber-600" iconBg="bg-amber-50" />
        <StatsCard title="Milestones" value={`${completedMilestones}/${mockMilestones.length}`} change="Completed" trend="up" icon={Flag} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatsCard title="Team Size" value="8" change="All active" trend="up" icon={Users} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SimpleBarChart data={taskData} title="Weekly Task Completion Rate (%)" color1="#3b82f6" />
        <SimpleLineChart data={impactData} title="Project Impact Score" color="#8b5cf6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tasks */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Recent Tasks</h3>
            <Link to="/dashboard/manager/tasks" className="text-xs text-blue-600 font-medium flex items-center gap-1">View all <ArrowUpRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-3">
            {mockTasks.slice(0, 5).map(t => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${t.status === 'done' ? 'bg-emerald-500' : t.status === 'in_progress' ? 'bg-blue-500' : 'bg-gray-300'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{t.title}</p>
                  <p className="text-xs text-gray-400">{t.assignee}</p>
                </div>
                <Badge label={t.priority} type="priority" />
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900">Milestones</h3>
            <Link to="/dashboard/manager/milestones" className="text-xs text-blue-600 font-medium flex items-center gap-1">View all <ArrowUpRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-4">
            {mockMilestones.map(m => (
              <div key={m.id} className="p-3 rounded-xl bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{m.title}</p>
                  <Badge label={m.status} type="status" />
                </div>
                <ProgressBar value={m.progress} showLabel size="sm" color={m.status === 'completed' ? 'bg-emerald-500' : 'gradient-bg'} />
                <p className="text-xs text-gray-400 mt-1">Due {m.dueDate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
