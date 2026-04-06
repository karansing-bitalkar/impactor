import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Shield, Bell, Globe, Database, Key, Save, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

export default function SystemSettings() {
  const [general, setGeneral] = useState({ platformName: 'Impactor', supportEmail: 'support@impactor.io', maxUsers: '100000', sessionTimeout: '30', storageLimit: '10' });
  const [security, setSecurity] = useState({ mfaRequired: false, ipWhitelist: false, auditLogs: true, ssoEnabled: true });
  const [notifs, setNotifs] = useState({ systemAlerts: true, maintenanceNotice: true, securityWarnings: true, usageReports: false });

  return (
    <DashboardLayout>
      <PageHeader title="System Settings" description="Global platform configuration and management" />

      <div className="space-y-6">
        {/* General */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5"><Globe className="w-5 h-5 text-blue-600" /><h3 className="font-display font-semibold text-gray-900">General Settings</h3></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Platform Name', key: 'platformName' },
              { label: 'Support Email', key: 'supportEmail' },
              { label: 'Max Users', key: 'maxUsers' },
              { label: 'Session Timeout (min)', key: 'sessionTimeout' },
              { label: 'Storage Limit (TB)', key: 'storageLimit' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input value={general[f.key as keyof typeof general]} onChange={e => setGeneral(g => ({ ...g, [f.key]: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('General settings saved!')} className="mt-4 flex items-center gap-2 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5"><Shield className="w-5 h-5 text-blue-600" /><h3 className="font-display font-semibold text-gray-900">Security Settings</h3></div>
          <div className="space-y-4">
            {[
              { key: 'mfaRequired', label: 'Require MFA for All Users', desc: 'Force multi-factor authentication platform-wide' },
              { key: 'ipWhitelist', label: 'IP Allowlist', desc: 'Restrict access to approved IP ranges only' },
              { key: 'auditLogs', label: 'Enable Audit Logs', desc: 'Log all user actions for compliance' },
              { key: 'ssoEnabled', label: 'Enable SSO', desc: 'Allow SAML/OAuth single sign-on' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-1">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <button onClick={() => setSecurity(s => ({ ...s, [item.key]: !s[item.key as keyof typeof s] }))}
                  className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${security[item.key as keyof typeof security] ? 'bg-blue-600' : 'bg-gray-200'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${security[item.key as keyof typeof security] ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5"><Bell className="w-5 h-5 text-blue-600" /><h3 className="font-display font-semibold text-gray-900">System Notifications</h3></div>
          <div className="space-y-4">
            {[
              { key: 'systemAlerts', label: 'System Alerts', desc: 'Critical platform alerts to admin team' },
              { key: 'maintenanceNotice', label: 'Maintenance Notices', desc: 'Notify users of scheduled maintenance' },
              { key: 'securityWarnings', label: 'Security Warnings', desc: 'Immediate alerts for security incidents' },
              { key: 'usageReports', label: 'Weekly Usage Reports', desc: 'Weekly platform statistics digest' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-1">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <button onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key as keyof typeof n] }))}
                  className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${notifs[item.key as keyof typeof notifs] ? 'bg-blue-600' : 'bg-gray-200'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifs[item.key as keyof typeof notifs] ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-2xl border border-red-100 p-6">
          <div className="flex items-center gap-2 mb-4"><AlertTriangle className="w-5 h-5 text-red-600" /><h3 className="font-display font-semibold text-red-900">Danger Zone</h3></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['Clear All Cache', 'Reset Demo Data', 'Maintenance Mode', 'Force Logout All'].map((action, i) => (
              <button key={i} onClick={() => toast.error(`${action} requires super admin confirmation`)}
                className="px-4 py-2.5 border border-red-300 text-red-700 text-sm font-medium rounded-xl hover:bg-red-100 text-left">
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
