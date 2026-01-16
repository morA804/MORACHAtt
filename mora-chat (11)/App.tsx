
import React, { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import { UserStatus } from './types';
import Register from './components/Auth/Register';
import Plans from './components/Subscription/Plans';
import ChatInterface from './components/Chat/ChatInterface';
import Sidebar from './components/Layout/Sidebar';
import Profile from './components/Profile/Profile';
import AdminDashboard from './components/Admin/Dashboard';
import Welcome from './components/Auth/Welcome';
import Favorites from './components/Favorites/Favorites';
import Support from './components/Support/Support';
import Developer from './components/Developer/Developer';

const App: React.FC = () => {
  const { user } = useApp();
  const [currentView, setCurrentView] = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [authMode, setAuthMode] = useState<'register' | 'login' | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Immediate auth check to prevent flash
  useEffect(() => {
    const checkAuth = () => {
      const savedUserId = localStorage.getItem('mora_current_user');
      if (savedUserId) {
        // User is logged in, no need to show welcome/auth
        setShowWelcome(false);
        setAuthMode(null);
      }
      setIsCheckingAuth(false);
    };
    checkAuth();
  }, []);

  // 1. Auto-redirect to plans if user status in DB is NEEDS_PLAN
  useEffect(() => {
    if (user?.status === UserStatus.NEEDS_PLAN) {
      setCurrentView('plans');
    }
  }, [user?.status]);

  // 2. RESTORE PAYMENT STATE: Check LocalStorage on mount
  // If user left while paying, take them back to Plans screen immediately
  useEffect(() => {
    const pendingPaymentPlan = localStorage.getItem('mora_pending_payment_plan');
    if (pendingPaymentPlan && user) {
      setCurrentView('plans');
    }
  }, [user]);

  // 3. Listen for hash changes (used by Model Lock & Chat Restrictions)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#plans') {
        setCurrentView('plans');
        window.location.hash = ''; // Clear hash
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Show nothing while checking auth (prevents flash)
  if (isCheckingAuth) {
    return (
      <div className="h-screen w-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  // If user is logged in
  if (user) {
    // Full Screen Views
    if (currentView === 'plans') {
      return <Plans onClose={() => setCurrentView('chat')} />;
    }

    if (currentView === 'profile') {
      return <Profile onClose={() => setCurrentView('chat')} onSwitchToPlans={() => setCurrentView('plans')} />;
    }

    if (currentView === 'favorites') {
      return <Favorites onClose={() => setCurrentView('chat')} />;
    }

    if (currentView === 'admin') {
      // Admin Dashboard is now a full page view, pass ability to go back to chat
      return <AdminDashboard onClose={() => setCurrentView('chat')} />;
    }

    return (
      <div className="relative h-screen overflow-hidden bg-slate-900 text-white font-cairo">
        <Sidebar
          currentView={currentView}
          setView={setCurrentView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="h-full w-full relative">
          {/* Chat is the default main view */}
          <ChatInterface onToggleSidebar={() => setSidebarOpen(true)} />

          {/* Modals layered on top of Chat */}
          {currentView === 'support' && (
            <Support onClose={() => setCurrentView('chat')} />
          )}

          {currentView === 'developer' && (
            <Developer onClose={() => setCurrentView('chat')} />
          )}
        </main>
      </div>
    );
  }

  // Not logged in flow
  if (showWelcome && !authMode) {
    return <Welcome onStart={() => setAuthMode('register')} onLogin={() => setAuthMode('login')} />;
  }

  // Pass initial mode and back handler
  // Handle Register Success to switch to Plans view immediately
  return (
    <Register
      initialMode={authMode === 'login'}
      onBack={() => setAuthMode(null)}
      onRegisterSuccess={() => setCurrentView('plans')}
    />
  );
};

export default App;
