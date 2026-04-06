import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { mockNotifications } from '@/lib/mockData';
import { Notification } from '@/types';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import { toast } from 'sonner';

const typeColors = { success: 'bg-emerald-100 text-emerald-600', warning: 'bg-amber-100 text-amber-600', error: 'bg-red-100 text-red-600', info: 'bg-blue-100 text-blue-600' };

export default function ManagerNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout>
      <PageHeader title="Notifications" description={`${unread} unread`}
        action={unread > 0 ? (
          <button onClick={() => { setNotifications(ns => ns.map(n => ({ ...n, read: true }))); toast.success('All read'); }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        ) : null}
      />
      <div className="space-y-3">
        {notifications.map(n => (
          <div key={n.id} className={`bg-white rounded-xl border shadow-sm p-4 flex items-start gap-4 ${!n.read ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100'}`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColors[n.type]}`}><Bell className="w-4 h-4" /></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />}
              </div>
              <p className="text-sm text-gray-600">{n.message}</p>
              <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(n.createdAt)}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {!n.read && <button onClick={() => setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x))} className="p-1.5 rounded-lg hover:bg-blue-100 text-gray-400 hover:text-blue-600"><CheckCheck className="w-3.5 h-3.5" /></button>}
              <button onClick={() => { setNotifications(ns => ns.filter(x => x.id !== n.id)); toast.success('Removed'); }} className="p-1.5 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
