export type UserRole = 'individual' | 'organization' | 'manager' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  organization?: string;
  joinedAt: string;
  status: 'active' | 'inactive' | 'suspended';
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  status: 'not_started' | 'in_progress' | 'completed' | 'paused';
  progress: number;
  dueDate: string;
  createdAt: string;
  userId?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'high' | 'medium' | 'low';
  assignee?: string;
  dueDate: string;
  projectId?: string;
  createdAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'upcoming' | 'in_progress' | 'completed';
  progress: number;
  projectId?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'paused' | 'completed';
  progress: number;
  members: number;
  startDate: string;
  endDate: string;
  budget?: string;
  managerId?: string;
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  duration?: number;
  date: string;
  impact?: number;
  userId?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
