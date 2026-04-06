import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Building2, Bell, Shield, Globe, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function OrgSettings() {
  const [org, setOrg] = useState({ name: 'Apex Solutions Inc.', domain: 'apex.io', industry: 'Technology', size: '51-200', timezone: 'America/Los_Angeles' });
  const [notifs, setNotifs] = useState({ weeklyDigest: true, goalAlerts: true, memberJoined: true, reportReady: false });

  return (
    <DashboardLayout>
      <PageHeader title="Organization Settings" description="Configure your workspace preferences" />

      <div className="space-y-6">
        {/* Org Profile */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="w-5 h-5 text-blue-600" />
            <h3 className="font-display font-semibold text-gray-900">Organization Profile</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Organization Name', key: 'name', type: 'text' },
              { label: 'Domain', key: 'domain', type: 'text' },
              { label: 'Industry', key: 'industry', type: 'text' },
              { label: 'Company Size', key: 'size', type: 'text' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input type={f.type} value={org[f.key as keyof typeof org]}
                  onChange={e => setOrg(o => ({ ...o, [f.key]: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('Organization settings saved!')} className="mt-4 flex items-center gap-2 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Bell className="w-5 h-5 text-blue-600" />
            <h3 className="font-display font-semibold text-gray-900">Team Notifications</h3>
          </div>
          <div className="space-y-4">
            {[
              { key: 'weeklyDigest', label: 'Weekly Team Digest', desc: 'Summary of team performance sent every Monday' },
              { key: 'goalAlerts', label: 'Goal Due Alerts', desc: 'Alerts when team goals are approaching deadlines' },
              { key: 'memberJoined', label: 'New Member Joined', desc: 'When a new member joins the organization' },
              { key: 'reportReady', label: 'Report Ready', desc: 'Notification when a new report is generated' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-1">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <button
                  onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key as keyof typeof n] }))}
                  className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${notifs[item.key as keyof typeof notifs] ? 'bg-blue-600' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifs[item.key as keyof typeof notifs] ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Shield className="w-5 h-5 text-blue-600" />
            <h3 className="font-display font-semibold text-gray-900">Security Settings</h3>
          </div>
          <div className="space-y-3">
            {['Enable SSO / SAML', 'Require 2FA for all members', 'Session timeout (30 min)', 'IP allowlist'].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                <span className="text-sm text-gray-700">{s}</span>
                <span className="text-xs text-blue-600 font-medium cursor-pointer hover:text-blue-700" onClick={() => toast.info('Enterprise feature')}>Configure</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
