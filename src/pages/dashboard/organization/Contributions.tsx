import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { mockTeamMembers, mockActivities } from '@/lib/mockData';
import { getInitials } from '@/lib/utils';
import { Activity, Award, TrendingUp } from 'lucide-react';

export default function Contributions() {
  return (
    <DashboardLayout>
      <PageHeader title="Team Contributions" description="Individual contributions to organizational goals" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <p className="text-3xl font-display font-bold gradient-text">1,247</p>
          <p className="text-sm text-gray-500 mt-1">Total Impact Points</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <p className="text-3xl font-display font-bold gradient-text">43</p>
          <p className="text-sm text-gray-500 mt-1">Activities This Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
          <p className="text-3xl font-display font-bold gradient-text">8.4</p>
          <p className="text-sm text-gray-500 mt-1">Avg. Impact Score</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Contributors */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-display font-semibold text-gray-900 mb-4">Top Contributors</h3>
          <div className="space-y-3">
            {mockTeamMembers.map((m, i) => {
              const points = Math.round(100 + Math.random() * 200);
              return (
                <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                  <div className="w-6 text-center">
                    {i < 3 ? (
                      <Award className={`w-4 h-4 mx-auto ${i === 0 ? 'text-amber-500' : i === 1 ? 'text-gray-400' : 'text-amber-700'}`} />
                    ) : (
                      <span className="text-xs font-bold text-gray-400">#{i + 1}</span>
                    )}
                  </div>
                  <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {getInitials(m.name)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-400 capitalize">{m.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold gradient-text">{points}</p>
                    <p className="text-xs text-gray-400">pts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-display font-semibold text-gray-900 mb-4">Recent Team Activities</h3>
          <div className="space-y-3">
            {mockActivities.map(act => (
              <div key={act.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{act.description}</p>
                  <p className="text-xs text-gray-400">{act.date}</p>
                </div>
                <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                  <TrendingUp className="w-3 h-3" />+{act.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
