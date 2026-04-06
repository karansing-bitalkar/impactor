import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { mockNotifications } from '@/lib/mockData';
import { Notification } from '@/types';
import { Bell, CheckCheck, Trash2, Plus } from 'lucide-react';
import { formatRelativeTime, generateId } from '@/lib/utils';
import { toast } from 'sonner';

const typeColors = { success: 'bg-emerald-100 text-emerald-600', warning: 'bg-amber-100 text-amber-600', error: 'bg-red-100 text-red-600', info: 'bg-blue-100 text-blue-600' };

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'info' as Notification['type'] });
  const unread = notifications.filter(n => !n.read).length;

  const handleBroadcast = () => {
    if (!form.title || !form.message) { toast.error('Fill all fields'); return; }
    const newN: Notification = { id: generateId(), ...form, read: false, createdAt: new Date().toISOString() };
    setNotifications(ns => [newN, ...ns]);
    toast.success('Notification broadcasted to all users!');
    setShowModal(false);
    setForm({ title: '', message: '', type: 'info' });
  };

  return (
    <DashboardLayout>
      <PageHeader title="Notifications" description={`${unread} unread system notifications`}
        action={
          <div className="flex gap-2">
            <button onClick={() => { setNotifications(ns => ns.map(n => ({ ...n, read: true }))); toast.success('All read'); }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">
              <CheckCheck className="w-4 h-4" /> Mark all read
            </button>
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
              <Plus className="w-4 h-4" /> Broadcast
            </button>
          </div>
        }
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

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
            <div className="p-6 border-b border-gray-100"><h3 className="text-lg font-display font-bold">Broadcast Notification</h3></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea rows={3} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as Notification['type'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="info">Info</option><option value="success">Success</option><option value="warning">Warning</option><option value="error">Error</option>
                </select></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleBroadcast} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">Broadcast</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
