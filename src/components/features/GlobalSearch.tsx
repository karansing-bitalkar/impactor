import { useState, useRef, useEffect } from 'react';
import { Search, Target, ClipboardList, FolderKanban, Users, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockGoals, mockTasks, mockProjects, mockTeamMembers } from '@/lib/mockData';
import { getCurrentUser } from '@/lib/auth';

interface Result {
  id: string;
  type: 'goal' | 'task' | 'project' | 'user';
  title: string;
  subtitle: string;
  path: string;
}

const typeIcon = {
  goal: Target,
  task: ClipboardList,
  project: FolderKanban,
  user: Users,
};

const typeColor: Record<string, string> = {
  goal: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400',
  task: 'text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-400',
  project: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400',
  user: 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400',
};

function buildResults(role: string): Result[] {
  const results: Result[] = [];
  const base = role === 'admin' ? '/dashboard/admin' : role === 'manager' ? '/dashboard/manager' : role === 'organization' ? '/dashboard/organization' : '/dashboard/individual';

  mockGoals.forEach(g => results.push({ id: g.id, type: 'goal', title: g.title, subtitle: `${g.category} · ${g.status}`, path: `${base}/goals` }));
  mockTasks.forEach(t => results.push({ id: t.id, type: 'task', title: t.title, subtitle: `${t.assignee} · ${t.status}`, path: `${base}/tasks` }));
  mockProjects.forEach(p => results.push({ id: p.id, type: 'project', title: p.name, subtitle: `${p.status} · ${p.progress}%`, path: `${base}/projects` }));
  mockTeamMembers.forEach(u => results.push({ id: u.id, type: 'user', title: u.name, subtitle: u.email, path: `${base}/team` }));

  return results;
}

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const user = getCurrentUser();
  const allResults = buildResults(user?.role || 'individual');

  const filtered = query.trim().length > 1
    ? allResults.filter(r =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.subtitle.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : [];

  useEffect(() => { setHighlighted(0); }, [filtered.length]);

  const handleSelect = (r: Result) => {
    navigate(r.path);
    setQuery('');
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlighted(h => Math.min(h + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHighlighted(h => Math.max(h - 1, 0)); }
    if (e.key === 'Enter' && filtered[highlighted]) handleSelect(filtered[highlighted]);
    if (e.key === 'Escape') { setOpen(false); setQuery(''); }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.closest('.search-container')?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="search-container relative w-full max-w-sm">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
        <input
          ref={inputRef}
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search goals, tasks, projects…"
          className="w-full pl-9 pr-8 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-750 transition-all"
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false); }} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl z-50 overflow-hidden animate-slide-up">
          <div className="p-1">
            {filtered.map((r, i) => {
              const Icon = typeIcon[r.type];
              return (
                <button
                  key={r.id + r.type}
                  onClick={() => handleSelect(r)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    i === highlighted ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColor[r.type]}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{r.title}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{r.subtitle}</p>
                  </div>
                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium capitalize ${typeColor[r.type]}`}>{r.type}</span>
                </button>
              );
            })}
          </div>
          <div className="px-3 py-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <span className="text-xs text-gray-400">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
            <span className="text-xs text-gray-300 dark:text-gray-600">↑↓ navigate · Enter select · Esc close</span>
          </div>
        </div>
      )}

      {open && query.trim().length > 1 && filtered.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl z-50 p-6 text-center animate-slide-up">
          <Search className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No results for "<span className="font-medium">{query}</span>"</p>
        </div>
      )}
    </div>
  );
}
