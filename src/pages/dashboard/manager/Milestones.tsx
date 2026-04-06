import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Badge from '@/components/features/Badge';
import ProgressBar from '@/components/features/ProgressBar';
import DeleteModal from '@/components/features/DeleteModal';
import { mockMilestones } from '@/lib/mockData';
import { Milestone } from '@/types';
import { generateId } from '@/lib/utils';
import { toast } from 'sonner';

export default function Milestones() {
  const [milestones, setMilestones] = useState<Milestone[]>(mockMilestones);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Milestone | null>(null);
  const [deleteItem, setDeleteItem] = useState<Milestone | null>(null);
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', status: 'upcoming' as Milestone['status'], progress: 0 });

  const openAdd = () => { setEditing(null); setForm({ title: '', description: '', dueDate: '', status: 'upcoming', progress: 0 }); setShowModal(true); };
  const openEdit = (m: Milestone) => { setEditing(m); setForm({ title: m.title, description: m.description, dueDate: m.dueDate, status: m.status, progress: m.progress }); setShowModal(true); };

  const handleSave = () => {
    if (!form.title) { toast.error('Title is required'); return; }
    if (editing) {
      setMilestones(ms => ms.map(m => m.id === editing.id ? { ...editing, ...form } : m));
      toast.success('Milestone updated!');
    } else {
      setMilestones(ms => [...ms, { ...form, id: generateId(), projectId: '1' }]);
      toast.success('Milestone created!');
    }
    setShowModal(false);
  };

  const statusColors = { completed: 'border-l-emerald-500', in_progress: 'border-l-blue-500', upcoming: 'border-l-amber-400' };

  return (
    <DashboardLayout>
      <PageHeader
        title="Milestones"
        description={`${milestones.filter(m => m.status === 'completed').length} completed · ${milestones.filter(m => m.status === 'in_progress').length} in progress`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Plus className="w-4 h-4" /> Add Milestone
          </button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Completed', value: milestones.filter(m => m.status === 'completed').length, color: 'text-emerald-600' },
          { label: 'In Progress', value: milestones.filter(m => m.status === 'in_progress').length, color: 'text-blue-600' },
          { label: 'Upcoming', value: milestones.filter(m => m.status === 'upcoming').length, color: 'text-amber-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
            <p className={`text-2xl font-display font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {milestones.map(m => (
          <div key={m.id} className={`bg-white rounded-2xl border-l-4 ${statusColors[m.status]} border border-gray-100 shadow-sm p-5 group hover:shadow-md transition-shadow`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-gray-900">{m.title}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{m.description}</p>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Badge label={m.status} type="status" />
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => setDeleteItem(m)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
            <ProgressBar value={m.progress} showLabel color={m.status === 'completed' ? 'bg-emerald-500' : 'gradient-bg'} />
            <p className="text-xs text-gray-400 mt-2">Due: {m.dueDate}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
            <div className="p-6 border-b border-gray-100"><h3 className="text-lg font-display font-bold">{editing ? 'Edit Milestone' : 'Add Milestone'}</h3></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Milestone['status'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="upcoming">Upcoming</option><option value="in_progress">In Progress</option><option value="completed">Completed</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Due Date</label>
                  <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Progress ({form.progress}%)</label>
                <input type="range" min="0" max="100" value={form.progress} onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))} className="w-full accent-blue-600" /></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editing ? 'Save' : 'Add'}</button>
            </div>
          </div>
        </div>
      )}
      {deleteItem && <DeleteModal title={deleteItem.title} onConfirm={() => { setMilestones(ms => ms.filter(m => m.id !== deleteItem.id)); toast.success('Milestone deleted'); }} onClose={() => setDeleteItem(null)} />}
    </DashboardLayout>
  );
}
