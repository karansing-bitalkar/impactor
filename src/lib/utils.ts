import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(dateStr);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    high: 'text-red-600 bg-red-50 border-red-200',
    medium: 'text-amber-600 bg-amber-50 border-amber-200',
    low: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  };
  return colors[priority] || 'text-gray-600 bg-gray-50 border-gray-200';
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    completed: 'text-blue-600 bg-blue-50 border-blue-200',
    in_progress: 'text-blue-600 bg-blue-50 border-blue-200',
    paused: 'text-amber-600 bg-amber-50 border-amber-200',
    planning: 'text-violet-600 bg-violet-50 border-violet-200',
    not_started: 'text-gray-600 bg-gray-50 border-gray-200',
    todo: 'text-gray-600 bg-gray-50 border-gray-200',
    review: 'text-violet-600 bg-violet-50 border-violet-200',
    done: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    inactive: 'text-gray-600 bg-gray-50 border-gray-200',
    suspended: 'text-red-600 bg-red-50 border-red-200',
    upcoming: 'text-amber-600 bg-amber-50 border-amber-200',
  };
  return colors[status] || 'text-gray-600 bg-gray-50 border-gray-200';
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
