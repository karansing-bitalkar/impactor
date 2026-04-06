import { useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Badge from '@/components/features/Badge';
import DeleteModal from '@/components/features/DeleteModal';
import Pagination from '@/components/features/Pagination';
import { mockTasks } from '@/lib/mockData';
import { Task } from '@/types';
import { generateId, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

const ITEMS_PER_PAGE = 10;

const columns = [
  { id: 'todo', label: 'To Do', color: 'bg-gray-100 dark:bg-gray-800' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-blue-50 dark:bg-blue-900/20' },
  { id: 'review', label: 'Review', color: 'bg-violet-50 dark:bg-violet-900/20' },
  { id: 'done', label: 'Done', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
];

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [deleteItem, setDeleteItem] = useState<Task | null>(null);
  const [view, setView] = useState<'board' | 'list'>('board');
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo' as Task['status'], priority: 'medium' as Task['priority'], assignee: '', dueDate: '' });

  const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openAdd = () => { setEditing(null); setForm({ title: '', description: '', status: 'todo', priority: 'medium', assignee: '', dueDate: '' }); setShowModal(true); };
  const openEdit = (t: Task) => { setEditing(t); setForm({ title: t.title, description: t.description, status: t.status, priority: t.priority, assignee: t.assignee || '', dueDate: t.dueDate }); setShowModal(true); };

  const handleSave = () => {
    if (!form.title) { toast.error('Task title is required'); return; }
    if (editing) {
      setTasks(ts => ts.map(t => t.id === editing.id ? { ...editing, ...form } : t));
      toast.success('Task updated!');
    } else {
      setTasks(ts => [...ts, { ...form, id: generateId(), projectId: '1', createdAt: new Date().toISOString().split('T')[0] }]);
      toast.success('Task created!');
      setPage(1);
    }
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Tasks"
        description={`${tasks.filter(t => t.status === 'done').length}/${tasks.length} completed`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button onClick={() => setView('board')} className={`px-3 py-2 text-sm font-medium ${view === 'board' ? 'gradient-bg text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Board</button>
              <button onClick={() => setView('list')} className={`px-3 py-2 text-sm font-medium ${view === 'list' ? 'gradient-bg text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>List</button>
            </div>
            <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>
        }
      />

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search tasks..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
      </div>

      {view === 'board' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map(col => {
            const colTasks = filtered.filter(t => t.status === col.id);
            return (
              <div key={col.id} className={`${col.color} rounded-2xl p-4`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{col.label}</h3>
                  <span className="text-xs font-bold text-gray-500 bg-white dark:bg-gray-700 px-2 py-0.5 rounded-full">{colTasks.length}</span>
                </div>
                <div className="space-y-2">
                  {colTasks.map(t => (
                    <div key={t.id} className="bg-white dark:bg-gray-900 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-gray-900 leading-tight flex-1">{t.title}</p>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <button onClick={() => openEdit(t)} className="p-0.5 hover:text-blue-600 text-gray-400"><Pencil className="w-3 h-3" /></button>
                          <button onClick={() => setDeleteItem(t)} className="p-0.5 hover:text-red-600 text-gray-400"><Trash2 className="w-3 h-3" /></button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 truncate">{t.assignee}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge label={t.priority} type="priority" />
                        <span className="text-xs text-gray-400">{t.dueDate}</span>
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && <p className="text-xs text-gray-400 text-center py-4">No tasks</p>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Task</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Assignee</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Due Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Priority</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map(t => (
                  <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{t.title}</p><p className="text-xs text-gray-400 mt-0.5 hidden sm:block">{t.description.slice(0, 50)}...</p></td>
                    <td className="px-4 py-3 hidden sm:table-cell"><span className="text-sm text-gray-600">{t.assignee}</span></td>
                    <td className="px-4 py-3 hidden md:table-cell"><span className="text-sm text-gray-500">{formatDate(t.dueDate)}</span></td>
                    <td className="px-4 py-3"><Badge label={t.status} type="status" /></td>
                    <td className="px-4 py-3"><Badge label={t.priority} type="priority" /></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteItem(t)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} onPageChange={setPage} />
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
            <div className="p-6 border-b border-gray-100"><h3 className="text-lg font-display font-bold">{editing ? 'Edit Task' : 'Create Task'}</h3></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Task['status'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="review">Review</option><option value="done">Done</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
                  <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as Task['priority'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Assignee</label>
                <input value={form.assignee} onChange={e => setForm(f => ({ ...f, assignee: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Team member name" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editing ? 'Save' : 'Create Task'}</button>
            </div>
          </div>
        </div>
      )}
      {deleteItem && <DeleteModal title={deleteItem.title} onConfirm={() => { setTasks(ts => ts.filter(t => t.id !== deleteItem.id)); toast.success('Task deleted'); }} onClose={() => setDeleteItem(null)} />}
    </DashboardLayout>
  );
}
