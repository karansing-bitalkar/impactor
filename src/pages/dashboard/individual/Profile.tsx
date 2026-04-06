import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { getCurrentUser } from '@/lib/auth';
import { User, Mail, Building2, Calendar, Shield, Bell, Palette } from 'lucide-react';
import { toast } from 'sonner';
import { getInitials } from '@/lib/utils';

export default function Profile() {
  const user = getCurrentUser()!;
  const [form, setForm] = useState({ name: user.name, email: user.email, organization: user.organization || '' });
  const [notifications, setNotifications] = useState({ email: true, push: true, weekly: true, mentions: false });

  const handleSave = () => toast.success('Profile updated successfully!');

  return (
    <DashboardLayout>
      <PageHeader title="Profile Settings" description="Manage your account information and preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
          <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
            {getInitials(user.name)}
          </div>
          <h3 className="font-display font-bold text-gray-900">{user.name}</h3>
          <p className="text-sm text-blue-600 font-medium capitalize mt-1">{user.role}</p>
          <p className="text-xs text-gray-400 mt-1">Member since {user.joinedAt}</p>
          <button onClick={() => toast.info('Avatar upload coming soon')} className="mt-4 w-full px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-xl hover:bg-gray-50">
            Change Avatar
          </button>

          <div className="mt-6 pt-6 border-t border-gray-100 space-y-3 text-left">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4 text-gray-400" />{user.email}
            </div>
            {user.organization && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Building2 className="w-4 h-4 text-gray-400" />{user.organization}
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-gray-400" />Joined {user.joinedAt}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-600 font-medium">Account Verified</span>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-semibold text-gray-900">Personal Information</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Organization</label>
                <input value={form.organization} onChange={e => setForm(f => ({ ...f, organization: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your company or team name" />
              </div>
              <button onClick={handleSave} className="px-5 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
                Save Changes
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <Bell className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-semibold text-gray-900">Notification Preferences</h3>
            </div>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                { key: 'weekly', label: 'Weekly Digest', desc: 'Weekly summary of your progress' },
                { key: 'mentions', label: 'Team Mentions', desc: 'When someone mentions you' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifications(n => ({ ...n, [item.key]: !n[item.key as keyof typeof n] }))}
                    className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${notifications[item.key as keyof typeof notifications] ? 'bg-blue-600' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifications[item.key as keyof typeof notifications] ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 rounded-2xl border border-red-100 p-6">
            <h3 className="font-display font-semibold text-red-900 mb-2">Danger Zone</h3>
            <p className="text-sm text-red-600 mb-4">These actions are irreversible. Please proceed with caution.</p>
            <div className="flex gap-3">
              <button onClick={() => toast.error('Contact support to delete your account')} className="px-4 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-xl hover:bg-red-100">
                Delete Account
              </button>
              <button onClick={() => toast.info('All data exported!')} className="px-4 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-xl hover:bg-red-100">
                Export All Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
