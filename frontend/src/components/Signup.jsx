import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { 
  Mail, 
  Lock, 
  Heart, 
  Cat, 
  UserPlus, 
  ArrowRight, 
  AlertCircle,
  Loader2,
  Sparkles 
} from 'lucide-react';

const Signup = ({ onComplete, onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [catName, setCatName] = useState('');
  const [catBreed, setCatBreed] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        email: email,
        catName: catName,
        catBreed: catBreed,
        role: "user",
        createdAt: new Date()
      });

      onComplete();
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setError("This email is already registered.");
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const inputWrapperStyles = "relative flex items-center group/input";
  const iconStyles = "absolute left-5 text-slate-400 dark:text-slate-600 group-focus-within/input:text-brand-primary transition-colors";
  
  // Slightly slimmer inputs for desktop and mobile
  const inputStyles = `
    w-full p-3.5 sm:p-4 pl-12 sm:pl-14
    bg-white/50 dark:bg-slate-800/50 
    dark:text-white 
    rounded-[1.2rem] sm:rounded-[1.5rem] 
    border border-white dark:border-slate-800 
    focus:border-brand-primary/40 
    focus:bg-white dark:focus:bg-slate-900 
    transition-all outline-none 
    font-medium text-sm
    placeholder:text-slate-300 dark:placeholder:text-slate-600
    shadow-sm
  `;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-6 sm:py-12 px-4 bg-[#FDF8EC] dark:bg-slate-950 relative transition-colors duration-500 overflow-hidden">
      
      {/* Background Ambient Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Reduced desktop max-width from max-w-xl to max-w-lg */}
      <div className="group max-w-lg w-full p-5 sm:p-10 bg-white/70 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[2.2rem] sm:rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-white dark:border-slate-800 relative z-10 animate-in fade-in zoom-in duration-700 overflow-hidden">
        
        {/* GLASS GLINT EFFECT */}
        <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>

        {/* Header Section - Tightened margins */}
        <div className="mb-5 sm:mb-8 text-center sm:text-left">
          <div className="w-9 h-9 sm:w-12 sm:h-12 bg-[#FDF8EC] dark:bg-slate-800 rounded-xl flex items-center justify-center mb-3 sm:mb-4 shadow-inner border border-brand-primary/5">
            <UserPlus className="text-brand-primary w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-1 tracking-tighter uppercase leading-none">
            Join Catify<span className="text-brand-primary">.</span>
          </h2>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="h-px w-6 sm:w-8 bg-brand-primary/30"></div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
              <p className="text-brand-primary font-bold text-[8px] sm:text-[9px] uppercase tracking-[0.3em]">
                Start your feline journey
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-[1rem] flex items-center gap-2 animate-in slide-in-from-top-2">
            <AlertCircle size={14} className="text-red-500 shrink-0" />
            <p className="text-red-600 dark:text-red-400 text-[9px] font-black uppercase tracking-widest">{error}</p>
          </div>
        )}
        
        <form onSubmit={handleSignup} className="space-y-4 sm:space-y-6">
          {/* Section 1: User Details */}
          <div className="space-y-2 sm:space-y-3">
            <p className="text-[9px] font-black text-brand-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-2">
              <span className="opacity-50 text-[8px]">01.</span> Account
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
              <div className={inputWrapperStyles}>
                <Mail className={iconStyles} size={15} />
                <input 
                  type="email" placeholder="Email Address" 
                  className={inputStyles}
                  onChange={(e) => setEmail(e.target.value)} required
                />
              </div>
              <div className={inputWrapperStyles}>
                <Lock className={iconStyles} size={15} />
                <input 
                  type="password" placeholder="Create Password" 
                  className={inputStyles}
                  onChange={(e) => setPassword(e.target.value)} required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Cat Details - Horizontal on desktop, vertical on mobile */}
          <div className="space-y-2 sm:space-y-3">
            <p className="text-[9px] font-black text-brand-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-2">
              <span className="opacity-50 text-[8px]">02.</span> Identity
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className={inputWrapperStyles}>
                <Heart className={iconStyles} size={15} />
                <input 
                  type="text" placeholder="Cat's Name" 
                  className={inputStyles}
                  onChange={(e) => setCatName(e.target.value)} required
                />
              </div>
              <div className={inputWrapperStyles}>
                <Cat className={iconStyles} size={15} />
                <input 
                  type="text" placeholder="Breed" 
                  className={inputStyles}
                  onChange={(e) => setCatBreed(e.target.value)} required
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="group/btn w-full bg-slate-900 dark:bg-brand-primary text-white p-3.5 sm:p-4 rounded-[1.2rem] sm:rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs hover:scale-[1.01] active:scale-95 transition-all shadow-lg shadow-brand-primary/20 mt-2 disabled:opacity-50 flex items-center justify-center gap-3 overflow-hidden"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <div className="flex items-center gap-2">
                Create Profile
                <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
              </div>
            )}
            {loading && <span>Saving...</span>}
          </button>
        </form>

        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">
            Already part of the family?
          </p>
          <button 
            onClick={onSwitch} 
            className="text-brand-primary font-black uppercase tracking-[0.1em] text-[10px] sm:text-[11px] hover:opacity-80 transition-all flex items-center gap-2 mx-auto"
          >
            Sign In Instead <ArrowRight size={12} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Institutional Footer - Simplified for height */}
      <div className="mt-6 opacity-20 hidden xs:block">
        <p className="text-[8px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.4em]">
          Premium Feline Care • 2026
        </p>
      </div>
    </div>
  );
};

export default Signup;