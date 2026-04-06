import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Mail } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import Badge from '@/components/features/Badge';
import DeleteModal from '@/components/features/DeleteModal';
import Pagination from '@/components/features/Pagination';
import { mockTeamMembers } from '@/lib/mockData';
import { User, UserRole } from '@/types';
import { getInitials, generateId } from '@/lib/utils';
import { toast } from 'sonner';

const ITEMS_PER_PAGE = 10;

export default function TeamMembers() {
  const [members, setMembers] = useState<User[]>(mockTeamMembers);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [deleteItem, setDeleteItem] = useState<User | null>(null);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', role: 'individual' as UserRole, status: 'active' as User['status'] });

  const filtered = members.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openAdd = () => { setEditing(null); setForm({ name: '', email: '', role: 'individual', status: 'active' }); setShowModal(true); };
  const openEdit = (m: User) => { setEditing(m); setForm({ name: m.name, email: m.email, role: m.role, status: m.status }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name || !form.email) { toast.error('Name and email are required'); return; }
    if (editing) {
      setMembers(ms => ms.map(m => m.id === editing.id ? { ...editing, ...form } : m));
      toast.success('Member updated!');
    } else {
      setMembers(ms => [...ms, { ...form, id: generateId(), organization: 'Apex Solutions', joinedAt: new Date().toISOString().split('T')[0] }]);
      toast.success('Team member added!');
      setPage(1);
    }
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Team Members"
        description={`${members.filter(m => m.status === 'active').length} active · ${members.length} total`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Plus className="w-4 h-4" /> Invite Member
          </button>
        }
      />

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search members..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Member</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Role</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Joined</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map(m => (
              <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{getInitials(m.name)}</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{m.name}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1"><Mail className="w-3 h-3" />{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className="text-sm text-gray-600 capitalize">{m.role}</span>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-sm text-gray-500">{m.joinedAt}</span>
                </td>
                <td className="px-4 py-3"><Badge label={m.status} type="status" /></td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => setDeleteItem(m)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-gray-400">No members found</div>
        )}
      </div>

      <Pagination currentPage={page} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} onPageChange={setPage} />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-display font-bold">{editing ? 'Edit Member' : 'Invite Team Member'}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Jane Doe" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="jane@company.com" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                  <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value as UserRole }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="individual">Individual</option>
                    <option value="manager">Manager</option>
                    <option value="organization">Organization</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as User['status'] }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select></div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">{editing ? 'Save' : 'Invite Member'}</button>
            </div>
          </div>
        </div>
      )}

      {deleteItem && <DeleteModal title={deleteItem.name} onConfirm={() => { setMembers(ms => ms.filter(m => m.id !== deleteItem.id)); toast.success('Member removed'); }} onClose={() => setDeleteItem(null)} />}
    </DashboardLayout>
  );
}
