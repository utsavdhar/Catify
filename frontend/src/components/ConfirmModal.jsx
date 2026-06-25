import React from 'react';
import { createPortal } from 'react-dom'; // Added Portal
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  // We use a Portal to ensure the modal isn't trapped inside a scrolling container
  if (typeof document === 'undefined') return null;

  const modalRoot = document.body;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 pointer-events-auto">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          
          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-[10000] bg-white dark:bg-slate-900 w-full max-w-[340px] rounded-[2.5rem] p-8 shadow-2xl border border-white dark:border-slate-800 text-center"
          >
            <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="text-red-500" size={28} />
            </div>
            
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tighter">
              {title}
            </h3>
            <p className="text-[11px] font-bold text-slate-400 leading-relaxed mb-8 px-4">
              {message}
            </p>

            <div className="flex flex-col gap-3">
              <button 
                onClick={onConfirm}
                className="w-full py-4 bg-red-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20 active:scale-95 transition-all"
              >
                Delete Forever
              </button>
              <button 
                onClick={onCancel}
                className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                Keep Memory
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    modalRoot
  );
};

export default ConfirmModal;