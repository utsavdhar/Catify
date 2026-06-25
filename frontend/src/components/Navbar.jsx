import React from 'react';
import { useUser } from '../context/UserContext';
import { 
  Bell, 
  Sun, 
  Moon, 
  LogOut, 
  Crown, 
  User as UserIcon 
} from 'lucide-react';

const Navbar = ({ onLogout, darkMode, setDarkMode, onNavigate }) => {
  const { user, profile, unreadCount } = useUser();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-950/80 backdrop-blur-xl border-b border-brand-primary/5 dark:border-slate-800/50 transition-all duration-300">
      {/* SAFE AREA WRAPPER:
          pt-[env(...)] adds space ONLY when on a home-screen PWA or notch device.
          pb-2 ensures the content doesn't touch the bottom border on small screens.
      */}
      <div className="pt-[env(safe-area-inset-top)] px-3 sm:px-8 w-full flex flex-col justify-center">
        
        {/* CONTENT CONTAINER:
            We use a fixed height (h-16 or h-20) here so the internal items 
            stay perfectly centered vertically regardless of the notch height above.
        */}
        <div className="flex justify-between items-center h-16 sm:h-24 w-full">
          
          {/* Brand Section */}
          <div 
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0" 
            onClick={() => onNavigate('dashboard')}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-transform group-hover:rotate-6">
              <img 
                src="/icon.png" 
                alt="Catify Logo" 
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col leading-none">
              <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">
                Catify<span className="text-brand-primary">.</span>
              </h1>
              <div className="flex items-center gap-1 mt-0.5">
                <Crown size={8} className="text-brand-primary fill-brand-primary" />
                <span className="text-[7px] sm:text-[9px] font-black text-brand-primary uppercase tracking-[0.3em]">
                  Premium
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-5">
            
            {/* Cat Profile Greeting */}
            {user && profile && (
              <div className="hidden md:flex flex-col items-end mr-2 border-r border-slate-200 dark:border-slate-800 pr-4">
                <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Active Feline</p>
                <p className="text-[11px] font-black uppercase text-brand-primary tracking-tighter leading-none flex items-center gap-1">
                  <UserIcon size={10} strokeWidth={3} /> {profile.catName}
                </p>
              </div>
            )}

            {/* Notification Hub */}
            {user && (
              <button 
                className="relative p-1.5 sm:p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors shrink-0 group"
                onClick={() => onNavigate('notifications')}
              >
                <Bell 
                  size={20} 
                  className="text-slate-600 dark:text-slate-400 group-hover:text-brand-primary transition-colors" 
                  strokeWidth={2}
                />
                
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white dark:border-slate-950 rounded-full flex items-center justify-center text-[8px] text-white font-black animate-bounce">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            )}

            {/* Theme Toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="relative w-10 h-6 sm:w-12 sm:h-7 flex items-center bg-slate-100 dark:bg-slate-800 rounded-full transition-all shrink-0 border border-slate-200 dark:border-slate-700"
            >
              <div className={`absolute w-5 h-5 sm:w-5.5 sm:h-5.5 bg-white dark:bg-brand-primary rounded-full shadow-md transform transition-all duration-500 ${darkMode ? 'translate-x-4.5 sm:translate-x-6' : 'translate-x-0.5 sm:translate-x-1'} flex items-center justify-center`}>
                {darkMode ? (
                  <Moon size={10} className="text-white fill-white" />
                ) : (
                  <Sun size={10} className="text-amber-500 fill-amber-500" />
                )}
              </div>
            </button>

            {user && (
              <div className="flex items-center shrink-0">
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-2 sm:mx-4"></div>
                <button 
                  onClick={onLogout}
                  className="group flex items-center gap-2 outline-none"
                >
                  <span className="hidden sm:inline text-[10px] sm:text-[11px] font-black text-slate-400 group-hover:text-red-500 uppercase tracking-[0.2em] whitespace-nowrap transition-colors">
                    Sign Out
                  </span>
                  <LogOut 
                    size={18} 
                    className="text-slate-400 group-hover:text-red-500 transition-colors" 
                    strokeWidth={2.5}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;