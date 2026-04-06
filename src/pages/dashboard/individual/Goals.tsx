import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Target } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Badge from '@/components/features/Badge';
import ProgressBar from '@/components/features/ProgressBar';
import DeleteModal from '@/components/features/DeleteModal';
import Pagination from '@/components/features/Pagination';
import { mockGoals } from '@/lib/mockData';
import { Goal } from '@/types';
import { formatDate, generateId } from '@/lib/utils';
import { toast } from 'sonner';

const ITEMS_PER_PAGE = 10;

const emptyGoal: Omit<Goal, 'id' | 'createdAt'> = {
  title: '', description: '', category: 'Financial', priority: 'medium',
  status: 'not_started', progress: 0, dueDate: '',
};

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [deleteGoal, setDeleteGoal] = useState<Goal | null>(null);
  const [form, setForm] = useState<Omit<Goal, 'id' | 'createdAt'>>(emptyGoal);
  const [page, setPage] = useState(1);

  const filtered = goals.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || g.status === filter;
    return matchSearch && matchFilter;
  });

  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openAdd = () => { setEditingGoal(null); setForm(emptyGoal); setShowModal(true); };
  const openEdit = (g: Goal) => { setEditingGoal(g); setForm({ ...g }); setShowModal(true); };

  const handleSave = () => {
    if (!form.title || !form.dueDate) { toast.error('Please fill all required fields'); return; }
    if (editingGoal) {
      setGoals(gs => gs.map(g => g.id === editingGoal.id ? { ...editingGoal, ...form } : g));
      toast.success('Goal updated successfully!');
    } else {
      setGoals(gs => [...gs, { ...form, id: generateId(), createdAt: new Date().toISOString().split('T')[0] }]);
      toast.success('Goal created successfully!');
      setPage(1);
    }
    setShowModal(false);
  };

  const handleDelete = (goal: Goal) => {
    setGoals(gs => gs.filter(g => g.id !== goal.id));
    toast.success('Goal deleted');
  };

  const handleSearch = (v: string) => { setSearch(v); setPage(1); };
  const handleFilter = (v: string) => { setFilter(v); setPage(1); };

  return (
    <DashboardLayout>
      <PageHeader
        title="My Goals"
        description={`${goals.filter(g => g.status === 'in_progress').length} in progress · ${goals.filter(g => g.status === 'completed').length} completed`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Plus className="w-4 h-4" /> Add Goal
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search goals..." value={search} onChange={e => handleSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800" />
        </div>
        <select value={filter} onChange={e => handleFilter(e.target.value)}
          className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Status</option>
          <option value="not_started">Not Started</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="paused">Paused</option>
        </select>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {paginated.map(goal => (
          <div key={goal.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-gray-900 leading-tight">{goal.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{goal.category} · Due {formatDate(goal.dueDate)}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                <button onClick={() => openEdit(goal)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                <button onClick={() => setDeleteGoal(goal)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-4 line-clamp-2">{goal.description}</p>
            <div className="flex items-center gap-2 mb-3">
              <Badge label={goal.status} type="status" />
              <Badge label={goal.priority} type="priority" />
            </div>
            <ProgressBar value={goal.progress} showLabel color="gradient-bg" />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16 text-gray-400">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No goals found. Create your first goal!</p>
          </div>
        )}
      </div>

      <Pagination currentPage={page} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} onPageChange={setPage} />

      {/* CRUD Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-display font-bold text-gray-900">{editingGoal ? 'Edit Goal' : 'Create New Goal'}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Goal Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Increase quarterly revenue by 20%" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Describe the goal and how you'll achieve it" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {['Financial', 'Product', 'Growth', 'HR', 'Health', 'Education', 'Research', 'Security'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
                  <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as Goal['priority'] }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Goal['status'] }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="not_started">Not Started</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="paused">Paused</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Due Date *</label>
                  <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Progress ({form.progress}%)</label>
                <input type="range" min="0" max="100" value={form.progress} onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))}
                  className="w-full accent-blue-600" />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editingGoal ? 'Save Changes' : 'Create Goal'}</button>
            </div>
          </div>
        </div>
      )}

      {deleteGoal && (
        <DeleteModal title={deleteGoal.title} onConfirm={() => handleDelete(deleteGoal)} onClose={() => setDeleteGoal(null)} />
      )}
    </DashboardLayout>
  );
}
