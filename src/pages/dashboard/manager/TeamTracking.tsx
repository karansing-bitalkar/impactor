import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { mockTeamMembers, mockTasks } from '@/lib/mockData';
import { getInitials } from '@/lib/utils';
import Badge from '@/components/features/Badge';

export default function TeamTracking() {
  const memberStats = mockTeamMembers.map(m => {
    const assigned = mockTasks.filter(t => t.assignee === m.name);
    const done = assigned.filter(t => t.status === 'done').length;
    const total = assigned.length;
    const rate = total > 0 ? Math.round((done / total) * 100) : Math.round(50 + Math.random() * 50);
    return { ...m, assigned: total || Math.round(2 + Math.random() * 4), done: done || Math.round(1 + Math.random() * 3), rate };
  });

  return (
    <DashboardLayout>
      <PageHeader title="Team Tracking" description="Monitor individual team member performance" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
        {memberStats.map(m => (
          <div key={m.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {getInitials(m.name)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{m.name}</p>
                <p className="text-xs text-gray-400 capitalize">{m.role}</p>
              </div>
              <div className="ml-auto">
                <Badge label={m.status} type="status" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4 text-center">
              <div className="p-2 bg-gray-50 rounded-lg">
                <p className="text-base font-bold gradient-text">{m.assigned}</p>
                <p className="text-xs text-gray-400">Tasks</p>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <p className="text-base font-bold text-emerald-600">{m.done}</p>
                <p className="text-xs text-gray-400">Done</p>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <p className="text-base font-bold text-blue-600">{m.rate}%</p>
                <p className="text-xs text-gray-400">Rate</p>
              </div>
            </div>

            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-2 gradient-bg rounded-full transition-all" style={{ width: `${m.rate}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Assigned Tasks by Member */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-display font-semibold text-gray-900">Task Assignments</h3></div>
        <table className="w-full">
          <thead><tr className="border-b border-gray-100 bg-gray-50">
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Task</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Assignee</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Due</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-50">
            {mockTasks.map(t => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{t.title}</td>
                <td className="px-4 py-3 text-sm text-gray-600 hidden sm:table-cell">{t.assignee}</td>
                <td className="px-4 py-3"><Badge label={t.status} type="status" /></td>
                <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{t.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
