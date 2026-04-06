import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Clock, Zap } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import DeleteModal from '@/components/features/DeleteModal';
import Pagination from '@/components/features/Pagination';
import { mockActivities } from '@/lib/mockData';
import { Activity } from '@/types';
import { formatDate, generateId } from '@/lib/utils';
import { toast } from 'sonner';

const ITEMS_PER_PAGE = 10;

const activityTypes = ['Goal Progress', 'Team Meeting', 'Deep Work', 'Training', 'Client Call', 'Report Submitted', 'Review', 'Planning'];

export default function ActivityTracker() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [deleteItem, setDeleteItem] = useState<Activity | null>(null);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ type: 'Deep Work', description: '', duration: 60, date: '', impact: 7 });

  const filtered = activities.filter(a =>
    a.description.toLowerCase().includes(search.toLowerCase()) ||
    a.type.toLowerCase().includes(search.toLowerCase())
  );
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openAdd = () => { setEditing(null); setForm({ type: 'Deep Work', description: '', duration: 60, date: new Date().toISOString().split('T')[0], impact: 7 }); setShowModal(true); setPage(1); };
  const openEdit = (a: Activity) => {
    setEditing(a);
    setForm({ type: a.type, description: a.description, duration: a.duration || 60, date: a.date, impact: a.impact || 7 });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.description || !form.date) { toast.error('Please fill required fields'); return; }
    if (editing) {
      setActivities(as => as.map(a => a.id === editing.id ? { ...editing, ...form } : a));
      toast.success('Activity updated!');
    } else {
      setActivities(as => [{ ...form, id: generateId(), userId: '1' }, ...as]);
      toast.success('Activity logged!');
    }
    setShowModal(false);
  };

  const totalImpact = activities.reduce((s, a) => s + (a.impact || 0), 0);
  const totalTime = activities.reduce((s, a) => s + (a.duration || 0), 0);

  return (
    <DashboardLayout>
      <PageHeader
        title="Activity Tracker"
        description={`${activities.length} activities logged · ${Math.round(totalTime / 60)}h total`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Plus className="w-4 h-4" /> Log Activity
          </button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
          <p className="text-2xl font-display font-bold gradient-text">{activities.length}</p>
          <p className="text-xs text-gray-500 mt-1">Total Activities</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
          <p className="text-2xl font-display font-bold gradient-text">{Math.round(totalTime / 60)}h</p>
          <p className="text-xs text-gray-500 mt-1">Time Invested</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
          <p className="text-2xl font-display font-bold gradient-text">{totalImpact}</p>
          <p className="text-xs text-gray-500 mt-1">Impact Points</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search activities..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
        </div>
      </div>

      <div className="space-y-3">
        {paginated.map(act => (
          <div key={act.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-shadow group">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{act.type}</span>
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">{act.description}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-gray-400"><Clock className="w-3 h-3" />{act.duration}m</span>
                <span className="text-xs text-gray-400">{formatDate(act.date)}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-lg font-bold text-emerald-600">+{act.impact}</div>
              <div className="text-xs text-gray-400">impact</div>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => openEdit(act)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
              <button onClick={() => setDeleteItem(act)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-display font-bold">{editing ? 'Edit Activity' : 'Log New Activity'}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Activity Type</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {activityTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="What did you work on?" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration (minutes)</label>
                  <input type="number" min="5" max="480" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Date *</label>
                  <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Impact Score ({form.impact}/10)</label>
                <input type="range" min="1" max="10" value={form.impact} onChange={e => setForm(f => ({ ...f, impact: Number(e.target.value) }))} className="w-full accent-blue-600" />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editing ? 'Save Changes' : 'Log Activity'}</button>
            </div>
          </div>
        </div>
      )}

      <Pagination currentPage={page} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} onPageChange={setPage} />

      {deleteItem && <DeleteModal title={deleteItem.type} onConfirm={() => { setActivities(as => as.filter(a => a.id !== deleteItem.id)); toast.success('Activity deleted'); }} onClose={() => setDeleteItem(null)} />}
    </DashboardLayout>
  );
}
