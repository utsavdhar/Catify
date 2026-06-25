import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';

// Context Import
import { UserProvider, useUser } from './context/UserContext';

// Component Imports
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Signup from './components/Signup';
import Login from './components/Login';
import Splash from './components/Splash';
import CommunityFeed from './components/CommunityFeed';
import CatProfile from './components/CatProfile';
import AdoptionListing from './components/AdoptionListing';
import Store from './components/Store';
import Inbox from './components/Inbox';
import PawPals from './components/Pawpals';
import VetDirectory from './components/VetDirectory';
import FosterDirectory from './components/FosterDirectory';
import NotificationHub from './components/NotificationHub';
import Toast from './components/Toast'; 

/**
 * HIGH-PERFORMANCE VARIANTS
 */
const pageVariants = {
  initial: { 
    opacity: 0, 
    x: 20, 
    filter: "blur(4px)",
    transform: "translateZ(0)" 
  },
  animate: { 
    opacity: 1, 
    x: 0, 
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 30,
      mass: 1
    }
  },
  exit: { 
    opacity: 0, 
    x: -20, 
    filter: "blur(4px)",
    transition: {
      duration: 0.2, 
      ease: "easeInOut"
    }
  },
};

function AppContent() {
  const [screen, setScreen] = useState(() => {
    const saved = localStorage.getItem('catify-active-screen');
    return (saved && saved !== 'login' && saved !== 'signup') ? saved : 'splash';
  });
  
  const [toast, setToast] = useState(null); 
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const { user, loading } = useUser();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('catify-theme') === 'dark');

  // Detect Standalone (Home Screen) mode
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    localStorage.setItem('catify-active-screen', screen);
  }, [screen]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('catify-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('catify-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (!loading && screen !== 'splash') {
      if (user) {
        if (['login', 'signup'].includes(screen)) setScreen('dashboard');
      } else {
        if (!['signup', 'login'].includes(screen)) setScreen('login');
      }
    }
  }, [user, loading, screen]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('catify-active-screen'); 
      setScreen('login');
      showToast("Signed out successfully", "info");
    } catch (error) {
      showToast("Failed to sign out", "error");
      console.error(error);
    }
  };

  const navigateToProfile = (uid = null) => {
    setSelectedProfileId(uid);
    setScreen('profiles');
  };

  if (loading && screen !== 'splash') {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDF8EC] dark:bg-slate-950 transition-colors">
        <div className="text-5xl animate-bounce mb-6">🐱</div>
        <div className="w-48 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-primary animate-pulse w-1/2"></div>
        </div>
      </div>
    );
  }

  const getScreenComponent = () => {
    const commonProps = { notify: showToast };

    switch (screen) {
      case 'splash': return <Splash onGetStarted={() => setScreen(user ? 'dashboard' : 'login')} />;
      case 'login': return <Login onLogin={() => { setScreen('dashboard'); showToast("Welcome back!"); }} onSwitch={() => setScreen('signup')} />;
      case 'signup': return <Signup onComplete={() => { setScreen('dashboard'); showToast("Welcome to the family!"); }} onSwitch={() => setScreen('login')} />;
      case 'dashboard': return <Dashboard onNavigate={setScreen} {...commonProps} />;
      case 'pals': return <PawPals onBack={() => setScreen('dashboard')} onNavigateToProfile={navigateToProfile} {...commonProps} />;
      case 'community': return <CommunityFeed onBack={() => setScreen('dashboard')} onNavigateToProfile={navigateToProfile} {...commonProps} />;
      case 'messages': return <Inbox onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'profiles': return <CatProfile targetUserId={selectedProfileId} onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'shop': return <Store onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'adoption': return <AdoptionListing onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'vets': return <VetDirectory onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'foster': return <FosterDirectory onBack={() => setScreen('dashboard')} {...commonProps} />;
      case 'notifications': return <NotificationHub onBack={() => setScreen('dashboard')} onNavigateToProfile={navigateToProfile} {...commonProps} />;
      default: return null;
    }
  };

  const showNavbar = user && !['splash', 'login', 'signup'].includes(screen);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden flex flex-col">
        
        {showNavbar && (
          <Navbar 
            onLogout={handleLogout} 
            darkMode={darkMode} 
            setDarkMode={setDarkMode}
            onNavigate={(target) => {
              if (target === 'profiles') setSelectedProfileId(null);
              setScreen(target);
            }}
          />
        )}
        
        {/* THE FINAL BALANCED FIX:
            1. On Desktop/Browser: It adds a small 12px gap (pt-3) to separate content from the navbar.
            2. On Home Screen: It adds the safe-area notch height PLUS that same 12px gap.
        */}
        <main 
          className={`relative flex-grow w-full ${showNavbar ? 'pt-3' : 'pt-0'}`}
          style={{ 
            paddingTop: isStandalone && showNavbar 
              ? 'calc(env(safe-area-inset-top) + 12px)' 
              : showNavbar ? '12px' : '0px' 
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full"
              style={{ 
                position: 'relative', 
                willChange: 'transform, opacity' 
              }}
            >
              {getScreenComponent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {toast && (
            <Toast 
              message={toast.message} 
              type={toast.type} 
              onClose={() => setToast(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}