import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Search, 
  Home, 
  Star, 
  MapPin, 
  MessageCircle, 
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const FosterDirectory = ({ onBack }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  const [searchQuery, setSearchQuery] = useState('');

  const fosterHomes = [
    { id: 1, name: "Furryghor (Mirpur)", address: "80 Zoo Road, Mirpur 1216", phone: "+8801749264189", rating: "4.9", tags: ["5-Star", "CCTV Access", "Cage-Free"] },
    { id: 2, name: "Furryghor (Gulshan)", address: "Gulshan 2, Near DCC Market", phone: "+8801749264189", rating: "4.8", tags: ["Premium", "Play Zone"] },
    { id: 3, name: "Titlark Petwell Center", address: "Shyamoli, Dhaka", phone: "+8801326716514", rating: "4.7", tags: ["Wellness Hub", "Medical Care"] },
    { id: 4, name: "Little Whiskers", address: "Bashundhara R/A, Block C", phone: "+8801819211333", rating: "4.9", tags: ["Home Environment", "Cat Only"] },
    { id: 5, name: "Gulshan Pet Clinic Foster", address: "House 37, Road 27, Gulshan 1", phone: "+8801715078434", rating: "4.5", tags: ["Clinic Linked", "Emergency"] },
    { id: 6, name: "PAW Foundation Shelter", address: "Lalmatia, Block A", phone: "+8801711000000", rating: "4.8", tags: ["Rescue Focus", "Social Impact"] },
    { id: 7, name: "Kitty Home Service", address: "Sector 4, Uttara", phone: "+8801911789456", rating: "4.6", tags: ["Overnight", "Home Visit"] },
    { id: 8, name: "Poshora Pet Boarding", address: "House 33, Road 35/A, Gulshan 2", phone: "+8801326716514", rating: "4.4", tags: ["Professional", "Grooming"] },
    { id: 9, name: "Robinhood Rescue Home", address: "Road 9, Khilgaon", phone: "+8801763672169", rating: "4.7", tags: ["Rescue", "24/7 Support"] },
    { id: 10, name: "The Pet Getaway", address: "Dhanmondi, Road 12/A", phone: "+8801670112233", rating: "4.5", tags: ["Daycare", "Garden Access"] }
  ];

  const filteredHomes = fosterHomes.filter(h => 
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 pb-10 px-4 sm:px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-primary/10 dark:border-slate-800 pb-8">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <button onClick={onBack} className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:translate-x-[-4px] transition-transform flex items-center gap-1">
              <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
            </button>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
              Foster Homes<span className="text-brand-primary">.</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                  Safe Havens for Meows
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="relative w-full md:w-80 animate-in fade-in slide-in-from-right duration-700">
            <input 
              type="text" 
              placeholder="Search foster..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-full border border-white dark:border-slate-800 outline-none focus:ring-2 focus:ring-brand-primary/10 text-xs font-medium dark:text-white transition-all shadow-sm"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 opacity-50" />
          </div>
        </div>

        {/* FOSTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHomes.length > 0 ? filteredHomes.map((home, index) => (
            <div 
              key={home.id} 
              style={{ animationDelay: `${index * 40}ms` }}
              className="group relative p-8 rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer overflow-hidden flex flex-col h-full animate-in fade-in zoom-in"
            >
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-16 h-16 bg-[#FDF8EC] dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center shadow-inner border border-brand-primary/5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 ease-out">
                  <Home size={28} className="text-brand-primary" />
                </div>
                <div className="bg-brand-primary/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-brand-primary/20">
                  <Star size={10} className="fill-yellow-500 text-yellow-500" />
                  <span className="text-[10px] font-black text-brand-primary tracking-widest">{home.rating}</span>
                </div>
              </div>

              <div className="flex-1 relative z-10">
                <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tighter uppercase mb-2 leading-none group-hover:text-brand-primary transition-colors duration-300">
                  {home.name}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] font-medium leading-relaxed mb-4 flex items-start gap-2 group-hover:translate-x-1 duration-300">
                  <MapPin size={12} className="shrink-0 mt-0.5 text-brand-primary" />
                  {home.address}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {home.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-white/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 rounded-full text-[8px] font-black uppercase tracking-tighter border border-slate-100 dark:border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION FOOTER - FIXED FOR MOBILE CUTTING */}
              <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 relative z-10">
                <div className="flex gap-2.5 items-center shrink-0">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Inquiry</span>
                    <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white tracking-tight">{home.phone}</span>
                  </div>
                  <a 
                    href={`https://wa.me/${home.phone.replace(/[^0-9]/g, '')}`}
                    className="p-2 bg-emerald-500/10 text-emerald-600 rounded-full hover:bg-emerald-500 hover:text-white transition-all shrink-0"
                  >
                    <MessageCircle size={14} />
                  </a>
                </div>
                
                <div className="relative flex items-center justify-end flex-1 min-w-0">
                  <a 
                    href={`tel:${home.phone}`}
                    className="flex items-center text-[8px] sm:text-[9px] font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-slate-400 group-hover:text-brand-primary group-hover:opacity-0 transition-all duration-300 whitespace-nowrap overflow-hidden"
                  >
                    Book Stay <ShieldCheck className="ml-1 w-3 h-3" />
                  </a>
                  
                  <div className="absolute right-0 p-2 bg-slate-900 dark:bg-brand-primary rounded-full opacity-0 scale-50 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-lg pointer-events-none">
                    <ArrowRight className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-24 text-center flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-500">
              <Home size={48} className="text-slate-200 dark:text-slate-700" />
              <h2 className="text-xl font-black text-slate-400 dark:text-slate-600 uppercase tracking-tighter">No homes found</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Try a different search</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FosterDirectory;