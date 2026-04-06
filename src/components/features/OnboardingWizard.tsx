import { useState } from 'react';
import { Target, Users, User, CheckCircle2, ArrowRight, X, Zap } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { toast } from 'sonner';

interface OnboardingWizardProps {
  onComplete: () => void;
}

const steps = [
  { id: 1, title: 'Set Your First Goal', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { id: 2, title: 'Invite a Team Member', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  { id: 3, title: 'Customize Your Profile', icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
];

export default function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const user = getCurrentUser();

  // Step 1: Goal
  const [goal, setGoal] = useState({ title: '', category: 'Financial', dueDate: '' });
  // Step 2: Team
  const [invite, setInvite] = useState({ email: '', role: 'individual' });
  // Step 3: Profile
  const [profile, setProfile] = useState({ bio: '', organization: user?.organization || '', timezone: 'UTC-5 (Eastern)' });

  const handleNext = () => {
    if (step === 1) {
      if (!goal.title) { toast.error('Please enter a goal title'); return; }
      toast.success('Goal created! Great start.');
    }
    if (step === 2) {
      if (invite.email) toast.success(`Invitation sent to ${invite.email}`);
    }
    if (step === 3) {
      toast.success('Profile updated!');
      setTimeout(onComplete, 300);
      return;
    }
    setStep(s => s + 1);
  };

  const progress = ((step - 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-lg animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="relative gradient-bg p-6 text-white">
          <button onClick={onComplete} className="absolute top-4 right-4 p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-medium opacity-80">Getting Started</span>
          </div>
          <h2 className="text-xl font-display font-bold">Welcome to Impactor{user?.name ? `, ${user.name.split(' ')[0]}` : ''}! 🎉</h2>
          <p className="text-white/70 text-sm mt-1">Let's set you up for success in 3 quick steps</p>

          {/* Progress bar */}
          <div className="mt-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100 + 33}%` }} />
          </div>
          <div className="flex justify-between mt-2">
            {steps.map(s => (
              <div key={s.id} className={`flex items-center gap-1.5 text-xs ${step > s.id ? 'opacity-100' : step === s.id ? 'opacity-100' : 'opacity-40'}`}>
                {step > s.id ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <div className={`w-3.5 h-3.5 rounded-full border-2 ${step === s.id ? 'border-white bg-white/30' : 'border-white/40'}`} />
                )}
                <span className="hidden sm:inline">{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Goal */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">Set Your First Goal</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Define what you want to achieve</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Goal Title *</label>
                  <input
                    value={goal.title}
                    onChange={e => setGoal(g => ({ ...g, title: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Increase team productivity by 25%"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category</label>
                    <select
                      value={goal.category}
                      onChange={e => setGoal(g => ({ ...g, category: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['Financial', 'Product', 'Growth', 'Health', 'Education', 'Research'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Target Date</label>
                    <input
                      type="date"
                      value={goal.dueDate}
                      onChange={e => setGoal(g => ({ ...g, dueDate: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Invite */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-violet-50 dark:bg-violet-900/20 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">Invite a Team Member</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Collaboration drives results (optional)</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={invite.email}
                    onChange={e => setInvite(i => ({ ...i, email: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="colleague@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Their Role</label>
                  <select
                    value={invite.role}
                    onChange={e => setInvite(i => ({ ...i, role: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="individual">Individual Contributor</option>
                    <option value="manager">Project Manager</option>
                    <option value="organization">Organization Admin</option>
                  </select>
                </div>
                <div className="bg-violet-50 dark:bg-violet-900/10 rounded-xl p-3">
                  <p className="text-xs text-violet-700 dark:text-violet-400">
                    💡 Teams that collaborate on goals achieve <strong>3x better outcomes</strong>. You can skip this step and invite later.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Profile */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">Customize Your Profile</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Help your team know you</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Organization / Company</label>
                  <input
                    value={profile.organization}
                    onChange={e => setProfile(p => ({ ...p, organization: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your company or organization name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Bio</label>
                  <textarea
                    rows={2}
                    value={profile.bio}
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Tell your team a bit about yourself..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Timezone</label>
                  <select
                    value={profile.timezone}
                    onChange={e => setProfile(p => ({ ...p, timezone: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {['UTC-8 (Pacific)', 'UTC-7 (Mountain)', 'UTC-6 (Central)', 'UTC-5 (Eastern)', 'UTC+0 (London)', 'UTC+1 (Paris)', 'UTC+5:30 (Mumbai)', 'UTC+8 (Singapore)', 'UTC+9 (Tokyo)'].map(tz => <option key={tz}>{tz}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex items-center gap-3">
          {step > 1 && (
            <button onClick={() => setStep(s => s - 1)} className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Back
            </button>
          )}
          <button onClick={onComplete} className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 mr-auto">
            Skip for now
          </button>
          <button onClick={handleNext} className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity">
            {step === 3 ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Complete Setup
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
