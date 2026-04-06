import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, isAuthenticated } from '@/lib/auth';
import Sidebar from './Sidebar';
import LogoutModal from '@/components/features/LogoutModal';
import GlobalSearch from '@/components/features/GlobalSearch';
import OnboardingWizard from '@/components/features/OnboardingWizard';
import { Menu, Moon, Sun, Bell } from 'lucide-react';
import { useDarkMode } from '@/hooks/useDarkMode';
import { mockNotifications } from '@/lib/mockData';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const ONBOARDING_KEY = 'impactor_onboarding_done';

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showLogout, setShowLogout] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const navigate = useNavigate();
  const user = getCurrentUser();
  const { isDark, toggle: toggleDark } = useDarkMode();

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Show onboarding for new users (not demo accounts)
  useEffect(() => {
    if (!user) return;
    const demoEmails = ['alex@impactor.io', 'org@impactor.io', 'manager@impactor.io', 'admin@impactor.io'];
    const isDemoUser = demoEmails.includes(user.email);
    const done = localStorage.getItem(`${ONBOARDING_KEY}_${user.id}`);
    if (!isDemoUser && !done) {
      setTimeout(() => setShowOnboarding(true), 600);
    }
  }, [user]);

  const handleOnboardingComplete = () => {
    if (user) localStorage.setItem(`${ONBOARDING_KEY}_${user.id}`, 'true');
    setShowOnboarding(false);
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#f1f5f9] dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`${
        sidebarOpen ? 'translate-x-0 w-64' : isMobile ? '-translate-x-full w-64' : 'w-16'
      } fixed lg:relative z-30 h-full transition-all duration-300 ease-in-out flex-shrink-0`}>
        <Sidebar
          user={user}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          onLogout={() => setShowLogout(true)}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex-shrink-0 transition-colors">
          {isMobile ? (
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300">
              <Menu className="w-5 h-5" />
            </button>
          ) : (
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hidden lg:flex">
              <Menu className="w-4 h-4" />
            </button>
          )}

          {isMobile && (
            <span className="font-display font-bold text-gray-900 dark:text-white">Impactor</span>
          )}

          {/* Global Search */}
          <div className="flex-1 flex justify-center max-w-lg mx-auto">
            <GlobalSearch />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDark}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>

      {showLogout && <LogoutModal onClose={() => setShowLogout(false)} />}
      {showOnboarding && <OnboardingWizard onComplete={handleOnboardingComplete} />}
    </div>
  );
}
