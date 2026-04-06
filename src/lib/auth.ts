import { User, UserRole } from '@/types';

const STORAGE_KEY = 'impactor_auth';
const USERS_KEY = 'impactor_users';

export const demoAccounts = {
  individual: { email: 'alex@impactor.io', password: 'demo123', role: 'individual' as UserRole },
  organization: { email: 'org@impactor.io', password: 'demo123', role: 'organization' as UserRole },
  manager: { email: 'manager@impactor.io', password: 'demo123', role: 'manager' as UserRole },
  admin: { email: 'admin@impactor.io', password: 'demo123', role: 'admin' as UserRole },
};

const defaultUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@impactor.io',
    role: 'individual',
    organization: 'Self',
    joinedAt: '2024-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Apex Solutions',
    email: 'org@impactor.io',
    role: 'organization',
    organization: 'Apex Solutions Inc.',
    joinedAt: '2024-02-01',
    status: 'active',
  },
  {
    id: '3',
    name: 'Sarah Mitchell',
    email: 'manager@impactor.io',
    role: 'manager',
    organization: 'Apex Solutions Inc.',
    joinedAt: '2024-02-10',
    status: 'active',
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@impactor.io',
    role: 'admin',
    organization: 'Impactor HQ',
    joinedAt: '2023-12-01',
    status: 'active',
  },
];

function getStoredUsers(): User[] {
  const stored = localStorage.getItem(USERS_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

export function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getAllUsers(): User[] {
  return getStoredUsers();
}

export function login(email: string, password: string): User | null {
  const users = getStoredUsers();
  const user = users.find(u => u.email === email);
  if (!user) return null;

  // Demo accounts use demo123, registered users check password
  const stored = localStorage.getItem(`impactor_pwd_${email}`);
  const validPassword = stored ? stored === password : password === 'demo123';
  if (!validPassword) return null;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function register(name: string, email: string, role: UserRole, password: string): User {
  const users = getStoredUsers();
  const newUser: User = {
    id: Date.now().toString(),
    name,
    email,
    role,
    joinedAt: new Date().toISOString().split('T')[0],
    status: 'active',
  };
  users.push(newUser);
  saveUsers(users);
  localStorage.setItem(`impactor_pwd_${email}`, password);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  return newUser;
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCurrentUser(): User | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  return JSON.parse(stored);
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

export function getDashboardPath(role: UserRole): string {
  const paths: Record<UserRole, string> = {
    individual: '/dashboard/individual',
    organization: '/dashboard/organization',
    manager: '/dashboard/manager',
    admin: '/dashboard/admin',
  };
  return paths[role];
}
