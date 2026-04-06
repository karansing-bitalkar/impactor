import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Pagination from '@/components/features/Pagination';
import { ScrollText, User, Settings, LogIn, Target, Trash2, Plus, Pencil, Search } from 'lucide-react';

const allLogs = [
  { id: 1, user: 'admin@impactor.io', action: 'User Created', target: 'john.doe@company.com', type: 'create', timestamp: '2025-04-06 09:45:12', ip: '192.168.1.100' },
  { id: 2, user: 'admin@impactor.io', action: 'Role Updated', target: 'sarah@company.com → Manager', type: 'update', timestamp: '2025-04-06 09:30:05', ip: '192.168.1.100' },
  { id: 3, user: 'manager@impactor.io', action: 'Project Created', target: 'Mobile App Launch v2', type: 'create', timestamp: '2025-04-06 09:15:32', ip: '10.0.0.45' },
  { id: 4, user: 'org@impactor.io', action: 'Goal Updated', target: 'Revenue Growth Q2', type: 'update', timestamp: '2025-04-06 08:55:18', ip: '172.16.0.12' },
  { id: 5, user: 'alex@impactor.io', action: 'User Login', target: 'Successful authentication', type: 'auth', timestamp: '2025-04-06 08:40:00', ip: '203.0.113.45' },
  { id: 6, user: 'admin@impactor.io', action: 'User Deleted', target: 'old.user@company.com', type: 'delete', timestamp: '2025-04-06 08:20:45', ip: '192.168.1.100' },
  { id: 7, user: 'manager@impactor.io', action: 'Task Created', target: 'API Rate Limiting Implementation', type: 'create', timestamp: '2025-04-06 08:10:30', ip: '10.0.0.45' },
  { id: 8, user: 'admin@impactor.io', action: 'Settings Changed', target: 'MFA requirement enabled', type: 'settings', timestamp: '2025-04-05 18:30:15', ip: '192.168.1.100' },
  { id: 9, user: 'org@impactor.io', action: 'Report Generated', target: 'Q1 Impact Report', type: 'report', timestamp: '2025-04-05 17:45:00', ip: '172.16.0.12' },
  { id: 10, user: 'alex@impactor.io', action: 'Goal Created', target: 'Learn Machine Learning by Sept', type: 'create', timestamp: '2025-04-05 16:30:22', ip: '203.0.113.45' },
  { id: 11, user: 'manager@impactor.io', action: 'Milestone Updated', target: 'Beta Launch — 75% complete', type: 'update', timestamp: '2025-04-05 15:20:11', ip: '10.0.0.45' },
  { id: 12, user: 'admin@impactor.io', action: 'User Suspended', target: 'inactive.user@corp.com', type: 'delete', timestamp: '2025-04-05 14:55:00', ip: '192.168.1.100' },
  { id: 13, user: 'org@impactor.io', action: 'Team Member Added', target: 'newmember@apex.io', type: 'create', timestamp: '2025-04-05 13:40:00', ip: '172.16.0.12' },
  { id: 14, user: 'alex@impactor.io', action: 'Activity Logged', target: 'Client Call — 30 min', type: 'create', timestamp: '2025-04-05 12:00:00', ip: '203.0.113.45' },
  { id: 15, user: 'admin@impactor.io', action: 'System Backup', target: 'Full database backup completed', type: 'settings', timestamp: '2025-04-05 03:00:00', ip: '192.168.1.1' },
];

const actionIcons: Record<string, React.ReactNode> = {
  create: <Plus className="w-3.5 h-3.5 text-emerald-600" />,
  update: <Pencil className="w-3.5 h-3.5 text-blue-600" />,
  delete: <Trash2 className="w-3.5 h-3.5 text-red-600" />,
  auth: <LogIn className="w-3.5 h-3.5 text-violet-600" />,
  settings: <Settings className="w-3.5 h-3.5 text-amber-600" />,
  report: <ScrollText className="w-3.5 h-3.5 text-gray-600" />,
};

const actionColors: Record<string, string> = {
  create: 'bg-emerald-50',
  update: 'bg-blue-50',
  delete: 'bg-red-50',
  auth: 'bg-violet-50',
  settings: 'bg-amber-50',
  report: 'bg-gray-50',
};

const ITEMS_PER_PAGE = 10;

export default function ActivityLogs() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = allLogs.filter(l =>
    l.user.includes(search) ||
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.target.toLowerCase().includes(search.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <DashboardLayout>
      <PageHeader
        title="Activity Logs"
        description="Complete audit trail of all system activities"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[
          { v: allLogs.length.toString(), l: 'Total Events' },
          { v: allLogs.filter(l => l.type === 'create').length.toString(), l: 'Create Actions' },
          { v: allLogs.filter(l => l.type === 'update').length.toString(), l: 'Updates' },
          { v: allLogs.filter(l => l.type === 'delete').length.toString(), l: 'Delete Actions' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-xl font-display font-bold gradient-text">{s.v}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search logs..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-display font-semibold text-gray-900">Activity Log</h3>
          <span className="text-xs text-gray-400">{filtered.length} events found</span>
        </div>
        <div className="divide-y divide-gray-50">
          {paginated.map(log => (
            <div key={log.id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors">
              <div className={`w-8 h-8 ${actionColors[log.type]} rounded-lg flex items-center justify-center flex-shrink-0`}>
                {actionIcons[log.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">{log.action}</span>
                  <span className="text-sm text-gray-700 truncate">{log.target}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1 text-xs text-gray-400"><User className="w-3 h-3" />{log.user}</span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs text-gray-400">{log.ip}</span>
                </div>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:block">{log.timestamp}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400">No matching logs found</div>
          )}
        </div>
      </div>

      <Pagination currentPage={page} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} onPageChange={setPage} />
    </DashboardLayout>
  );
}
