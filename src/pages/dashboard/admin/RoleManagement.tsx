import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Shield, Users, FolderKanban, BarChart3, Settings, Bell, ScrollText, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const roles = [
  {
    name: 'Administrator', icon: Shield, color: 'text-red-600', bg: 'bg-red-50',
    count: 2, permissions: ['Full platform access', 'User management', 'System settings', 'All reports', 'Role management', 'Billing & subscriptions'],
  },
  {
    name: 'Project Manager', icon: FolderKanban, color: 'text-violet-600', bg: 'bg-violet-50',
    count: 5, permissions: ['Task management', 'Team tracking', 'Milestone management', 'Project reports', 'Team notifications', 'Resource allocation'],
  },
  {
    name: 'Organization', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50',
    count: 12, permissions: ['Team management', 'Organization goals', 'Analytics dashboard', 'Project oversight', 'Member invitations', 'Organization reports'],
  },
  {
    name: 'Individual', icon: BarChart3, color: 'text-emerald-600', bg: 'bg-emerald-50',
    count: 87, permissions: ['Personal goals', 'Activity tracking', 'Progress reports', 'Personal analytics', 'Profile management', 'Notifications'],
  },
];

const permMatrix = [
  { feature: 'Dashboard Access', admin: true, manager: true, org: true, individual: true },
  { feature: 'User Management', admin: true, manager: false, org: false, individual: false },
  { feature: 'Role Management', admin: true, manager: false, org: false, individual: false },
  { feature: 'System Settings', admin: true, manager: false, org: false, individual: false },
  { feature: 'All Projects', admin: true, manager: true, org: true, individual: false },
  { feature: 'Team Management', admin: true, manager: true, org: true, individual: false },
  { feature: 'Advanced Analytics', admin: true, manager: true, org: true, individual: false },
  { feature: 'Generate Reports', admin: true, manager: true, org: true, individual: true },
  { feature: 'Goal CRUD', admin: true, manager: true, org: true, individual: true },
  { feature: 'Billing Access', admin: true, manager: false, org: false, individual: false },
];

export default function RoleManagement() {
  return (
    <DashboardLayout>
      <PageHeader title="Role Management" description="Configure permissions for each user role" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {roles.map((role, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className={`w-10 h-10 ${role.bg} rounded-xl flex items-center justify-center mb-3`}>
              <role.icon className={`w-5 h-5 ${role.color}`} />
            </div>
            <h3 className="font-display font-semibold text-gray-900">{role.name}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{role.count} users</p>
            <div className="mt-4 space-y-1.5">
              {role.permissions.map((p, j) => (
                <div key={j} className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${role.color} flex-shrink-0`} />
                  <span className="text-xs text-gray-600">{p}</span>
                </div>
              ))}
            </div>
            <button onClick={() => toast.info('Role editing requires super-admin')} className="mt-4 w-full px-3 py-2 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50">
              Edit Permissions
            </button>
          </div>
        ))}
      </div>

      {/* Permission Matrix */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-display font-semibold text-gray-900">Permission Matrix</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Feature</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-red-500 uppercase">Admin</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-violet-500 uppercase">Manager</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-blue-500 uppercase">Org</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-emerald-500 uppercase">Individual</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {permMatrix.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">{row.feature}</td>
                  {[row.admin, row.manager, row.org, row.individual].map((v, j) => (
                    <td key={j} className="px-4 py-3 text-center">
                      {v ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <div className="w-4 h-4 rounded-full bg-gray-200 mx-auto" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
