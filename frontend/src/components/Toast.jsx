import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  // Auto-close timer logic
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const configs = {
    success: {
      icon: <CheckCircle className="text-emerald-500" size={18} />,
      bg: "bg-emerald-500",
      border: "border-emerald-500/20",
      accent: "text-emerald-600",
      lightBg: "bg-emerald-500/5"
    },
    error: {
      icon: <AlertCircle className="text-red-500" size={18} />,
      bg: "bg-red-500",
      border: "border-red-500/20",
      accent: "text-red-600",
      lightBg: "bg-red-500/5"
    },
    info: {
      icon: <Info className="text-sky-500" size={18} />,
      bg: "bg-sky-500",
      border: "border-sky-500/20",
      accent: "text-sky-600",
      lightBg: "bg-sky-500/5"
    }
  };

  const config = configs[type] || configs.success;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.8, filter: "blur(12px)", transition: { duration: 0.2 } }}
      className="fixed bottom-10 left-0 right-0 z-[9999] flex justify-center px-6 pointer-events-none"
    >
      <div className={`
        pointer-events-auto
        flex items-center gap-4 px-5 py-4
        bg-white/70 dark:bg-slate-900/80 backdrop-blur-2xl
        border ${config.border} 
        shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]
        rounded-[1.5rem] min-w-[320px] max-w-md
        relative overflow-hidden
      `}>
        {/* Visual Accent Line */}
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${config.bg}`} />
        
        {/* Progress Bar (Auto-dismiss timer) */}
        <motion.div 
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: 4, ease: "linear" }}
          className={`absolute bottom-0 left-0 h-[2px] opacity-30 ${config.bg}`}
        />

        <div className="shrink-0 flex items-center justify-center p-2 rounded-xl bg-white/50 dark:bg-slate-800/50 shadow-sm">
          {config.icon}
        </div>

        <div className="flex-grow">
          <p className={`text-[9px] font-black uppercase tracking-[0.2em] ${config.accent} opacity-80 mb-0.5`}>
            {type === 'success' ? 'Confirmed' : type}
          </p>
          <p className="text-[13px] font-bold text-slate-800 dark:text-slate-100 leading-tight">
            {message}
          </p>
        </div>

        <button 
          onClick={onClose}
          className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all active:scale-90 group"
        >
          <X size={16} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors" />
        </button>
      </div>
    </motion.div>
  );
};

export default Toast;