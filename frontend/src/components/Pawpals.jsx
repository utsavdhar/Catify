import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { 
  ChevronLeft, 
  Search, 
  Cat, 
  User, 
  SearchX, 
  Loader2,
  ArrowRight,
  Compass,
  Sparkles
} from 'lucide-react';

const PawPals = ({ onBack, onNavigateToProfile }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const [pals, setPals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPals = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const palsList = querySnapshot.docs
          .map(doc => ({
            id: doc.id,
            ...doc.data()
          }))
          .filter(pal => pal.id !== auth.currentUser?.uid);
          
        setPals(palsList);
      } catch (e) {
        console.error("Error fetching pals:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchPals();
  }, []);

  const filteredPals = pals.filter(pal => 
    pal.catName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pal.catBreed?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FDF8EC] dark:bg-slate-950">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
        <p className="text-[9px] font-black text-brand-primary uppercase tracking-[0.5em]">Scanning Neighbors...</p>
      </div>
    </div>
  );

  return (
    <div className="pt-24 pb-10 px-4 sm:px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION - IDENTICAL TO DASHBOARD */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-primary/10 dark:border-slate-800 pb-8">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <button 
              onClick={onBack} 
              className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:translate-x-[-4px] transition-transform flex items-center gap-1"
            >
              <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
            </button>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
              Paw Pals<span className="text-brand-primary">.</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                  Connect with other Meows 
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH BAR - EXACT DASHBOARD SPEC */}
          <div className="relative w-full md:w-80 animate-in fade-in slide-in-from-right duration-700">
            <input 
              type="text" 
              placeholder="Find a friend..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-full border border-white dark:border-slate-800 outline-none focus:ring-2 focus:ring-brand-primary/10 text-xs font-medium dark:text-white transition-all shadow-sm"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 opacity-50" />
          </div>
        </div>

        {/* PAL GRID - MATCHES DASHBOARD CARD DESIGN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPals.length > 0 ? filteredPals.map((pal, index) => (
            <div 
              key={pal.id} 
              onClick={() => onNavigateToProfile(pal.id)}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group relative p-8 rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer overflow-hidden flex flex-col h-full animate-in fade-in zoom-in"
            >
              {/* GLASS GLINT EFFECT */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>

              {/* PROFILE ICON BOX - REPLACING GENERIC BOX */}
              <div className="w-20 h-20 bg-[#FDF8EC] dark:bg-slate-800 rounded-[2.2rem] flex items-center justify-center mb-8 shadow-inner border border-brand-primary/5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 ease-out overflow-hidden relative">
                {pal.profilePic ? (
                  <img src={pal.profilePic} className="w-full h-full object-cover" alt={pal.catName} />
                ) : (
                  <Cat size={32} className="text-brand-primary/40 group-hover:text-brand-primary transition-colors" />
                )}
                {/* ONLINE INDICATOR */}
                <div className="absolute bottom-2 right-2 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
              </div>
              
              <div className="flex-1 relative z-10">
                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-1 tracking-tighter uppercase group-hover:text-brand-primary transition-colors duration-300">
                  {pal.catName || "Unknown Cat"}
                </h3>
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-4 italic">
                  {pal.catBreed || "Noble Breed"}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed mb-6 font-medium line-clamp-2">
                  {pal.bio || "Just a cool cat looking for new pals to pounce with."}
                </p>
              </div>
              
              {/* INTERACTIVE FOOTER - EXACT DASHBOARD CLONE */}
              <div className="flex items-center justify-between mt-auto relative z-10">
                <div className="flex items-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-brand-primary transition-colors duration-300">
                  View Profile <Compass className="ml-2 w-3 h-3 group-hover:rotate-180 transition-transform duration-700" />
                </div>
                
                <div className="p-2 bg-slate-900 dark:bg-brand-primary rounded-full opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 shadow-lg">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </div>
            </div>
          )) : (
            /* EMPTY STATE - MATCHES DASHBOARD SEARCHX */
            <div className="col-span-full text-center py-24 animate-in fade-in zoom-in duration-500">
              <div className="relative inline-block mb-6">
                <SearchX className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto" />
                <Cat className="w-6 h-6 text-slate-400 absolute -bottom-2 -right-2 animate-bounce" />
              </div>
              <h2 className="text-xl font-black text-slate-400 dark:text-slate-600 uppercase tracking-tighter mb-2">No pals found</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Try searching for a different breed</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PawPals;