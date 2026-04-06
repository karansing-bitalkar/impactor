import { useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Badge from '@/components/features/Badge';
import ProgressBar from '@/components/features/ProgressBar';
import DeleteModal from '@/components/features/DeleteModal';
import { mockProjects } from '@/lib/mockData';
import { Project } from '@/types';
import { formatDate, generateId } from '@/lib/utils';
import { toast } from 'sonner';

export default function OrgProjects() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleteItem, setDeleteItem] = useState<Project | null>(null);
  const [form, setForm] = useState({ name: '', description: '', status: 'planning' as Project['status'], progress: 0, members: 1, startDate: '', endDate: '', budget: '' });

  const filtered = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setEditing(null); setForm({ name: '', description: '', status: 'planning', progress: 0, members: 1, startDate: '', endDate: '', budget: '' }); setShowModal(true); };
  const openEdit = (p: Project) => { setEditing(p); setForm({ name: p.name, description: p.description, status: p.status, progress: p.progress, members: p.members, startDate: p.startDate, endDate: p.endDate, budget: p.budget || '' }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name) { toast.error('Project name is required'); return; }
    if (editing) {
      setProjects(ps => ps.map(p => p.id === editing.id ? { ...editing, ...form } : p));
      toast.success('Project updated!');
    } else {
      setProjects(ps => [...ps, { ...form, id: generateId(), managerId: '3' }]);
      toast.success('Project created!');
    }
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Projects"
        description={`${projects.filter(p => p.status === 'active').length} active · ${projects.length} total`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Plus className="w-4 h-4" /> New Project
          </button>
        }
      />

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-gray-900">{p.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{p.members} members · {p.budget}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 ml-2">
                <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                <button onClick={() => setDeleteItem(p)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-4 line-clamp-2">{p.description}</p>
            <Badge label={p.status} type="status" />
            <div className="mt-3">
              <ProgressBar value={p.progress} showLabel color="gradient-bg" />
            </div>
            <p className="text-xs text-gray-400 mt-2">{formatDate(p.startDate)} → {formatDate(p.endDate)}</p>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-3 text-center py-12 text-gray-400">No projects found</div>}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100"><h3 className="text-lg font-display font-bold">{editing ? 'Edit Project' : 'Create Project'}</h3></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Project Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Project['status'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="completed">Completed</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Team Size</label>
                  <input type="number" min="1" value={form.members} onChange={e => setForm(f => ({ ...f, members: Number(e.target.value) }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                  <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                  <input type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Budget</label>
                <input value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="$100,000" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Progress ({form.progress}%)</label>
                <input type="range" min="0" max="100" value={form.progress} onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))} className="w-full accent-blue-600" /></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editing ? 'Save' : 'Create'}</button>
            </div>
          </div>
        </div>
      )}

      {deleteItem && <DeleteModal title={deleteItem.name} onConfirm={() => { setProjects(ps => ps.filter(p => p.id !== deleteItem.id)); toast.success('Project deleted'); }} onClose={() => setDeleteItem(null)} />}
    </DashboardLayout>
  );
}
