import React from 'react';
import { PawPrint, Sparkles, ChevronRight, Milestone } from 'lucide-react';

const Splash = ({ onGetStarted }) => {
  return (
    // overflow-hidden prevents the "bounce" scroll on mobile
    <div className="h-screen w-full flex flex-col items-center justify-between bg-[#FDF8EC] dark:bg-slate-950 px-6 py-[5vh] text-center relative overflow-hidden transition-colors duration-500">
      
      {/* Ambient Backdrop */}
      <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[70%] h-[70%] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* 1. Logo Section - Uses vh-based sizing to shrink on short screens */}
      <div className="relative group mt-[2vh]">
        {/* Main Logo Box */}
        <div className="w-[25vh] h-[25vh] max-w-[176px] max-h-[176px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[3rem] sm:rounded-[4rem] shadow-xl flex items-center justify-center border border-white dark:border-slate-800 transition-all duration-700 p-6 sm:p-8">
          {/* Custom PNG Replacement for 🐱 */}
          <img 
            src="/cat-logo.png" 
            alt="Catify Logo" 
            className="w-full h-full object-contain drop-shadow-2xl select-none"
          />
        </div>
        
        {/* The Paw Icon - Replaced emoji with Lucide Icon */}
        <div className="absolute -bottom-1 -right-1 w-[8vh] h-[8vh] max-w-[56px] max-h-[56px] bg-brand-primary rounded-2xl flex items-center justify-center shadow-lg border-4 border-[#FDF8EC] dark:border-slate-950 animate-bounce">
          <PawPrint className="text-white w-[60%] h-[60%]" strokeWidth={2.5} />
        </div>
      </div>

      {/* 2. Brand Identity */}
      <div className="space-y-[1vh]">
        <h1 className="text-[8vh] sm:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">
          Catify<span className="text-brand-primary">.</span>
        </h1>
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-6 bg-brand-primary/30"></div>
          <p className="text-brand-primary font-bold text-[1.5vh] sm:text-[11px] uppercase tracking-[0.5em]">
            Premium Feline Care
          </p>
          <div className="h-px w-6 bg-brand-primary/30"></div>
        </div>
      </div>

      {/* 3. Heartwarming Tagline & Signature */}
      <div className="max-w-xs mx-auto space-y-[2vh]">
        <p className="text-[2.2vh] sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium italic">
          "Because every purr tells a story, and every cat deserves a home that listens."
        </p>
        <p className="text-[1.2vh] sm:text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">
          — Utsav Arko
        </p>
      </div>

      {/* 4. Action Button */}
      <div className="w-full">
        <button 
          onClick={onGetStarted}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-12 py-5 rounded-full text-[1.8vh] sm:text-sm font-black uppercase tracking-[0.3em] transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center justify-center gap-3 mx-auto group"
        >
          <Sparkles size={18} className="text-brand-primary group-hover:rotate-12 transition-transform" />
          Get Started
          <ChevronRight size={18} className="opacity-50 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 5. Institutional Footer */}
      <div className="pt-4">
        <p className="text-[1.2vh] sm:text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
          EST <Milestone size={10} className="text-brand-primary fill-brand-primary" /> 2026
        </p>
      </div>
    </div>
  );
};

export default Splash;