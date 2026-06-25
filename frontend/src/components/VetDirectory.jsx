import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Search, 
  AlertCircle, 
  ShieldPlus, 
  PhoneCall, 
  Star, 
  MapPin,
  Hospital,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const VetDirectory = ({ onBack }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const [searchQuery, setSearchQuery] = useState('');
  const [filterEmergency, setFilterEmergency] = useState(false);

  const dhakaVets = [
    { id: 1, name: "Central Veterinary Hospital", address: "48, Kazi Alauddin Road, Gulistan", phone: "01745-137090", rating: "4.5", tags: ["Government", "Emergency"] },
    { id: 2, name: "Furmillion Veterinary Clinic", address: "15/2, Block C, Tajmahal Road, Mohammadpur", phone: "01602-111222", rating: "4.9", tags: ["Surgery", "Vaccination"] },
    { id: 3, name: "Obhoyaronno (BAWF)", address: "Mohakhali DNCC Market, Dhaka", phone: "01718-643497", rating: "4.8", tags: ["Rescue", "Non-Profit"] },
    { id: 4, name: "Gulshan Pet-Animal Clinic", address: "4-5 DCC Super Market, Gulshan-2", phone: "01912-013615", rating: "4.6", tags: ["House Calls", "Surgery"] },
    { id: 5, name: "PAW Life Care", address: "1/12, Block-G, Lalmatia", phone: "01909-617994", rating: "4.7", tags: ["Premium Care", "Diagnostics", "Emergency"] },
    { id: 6, name: "Vet and Pet Care (VNPC)", address: "68/10, Zigatola Post Office Road, Dhanmondi", phone: "01835-666696", rating: "4.7", tags: ["Specialized", "Vaccine"] },
    { id: 7, name: "Teaching & Training Hospital", address: "Plot 5B, Road 114, Sector 18, Purbachal", phone: "01960-136749", rating: "4.5", tags: ["Advanced", "X-Ray", "Emergency"] },
    { id: 8, name: "AniMedCare Baridhara", address: "Block J, Baridhara", phone: "01713-267313", rating: "4.8", tags: ["Bloodwork", "Intl. Vaccines"] },
    { id: 9, name: "Biswas Veterinary Clinic", address: "109 Gulshan Badda Link Rd", phone: "01322-581020", rating: "4.4", tags: ["Consultation", "Online"] },
    { id: 10, name: "Elite Pet Care", address: "House 25, Road 9/C, Sector 5, Uttara", phone: "01818-417804", rating: "4.6", tags: ["Full Service", "Uttara"] }
  ];

  const filteredVets = dhakaVets.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesEmergency = filterEmergency ? v.tags.includes("Emergency") : true;
    return matchesSearch && matchesEmergency;
  });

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
              Vet Directory<span className="text-brand-primary">.</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                  Verified Clinics for Meows
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto animate-in fade-in slide-in-from-right duration-700">
            <div className="relative w-full md:w-80 order-2 sm:order-1">
              <input 
                type="text" 
                placeholder="Search clinic..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-4 pl-12 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-full border border-white dark:border-slate-800 outline-none focus:ring-2 focus:ring-brand-primary/10 text-xs font-medium dark:text-white transition-all shadow-sm"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 opacity-50" />
            </div>

            <button 
              onClick={() => setFilterEmergency(!filterEmergency)}
              className={`order-1 sm:order-2 px-6 py-4 rounded-full text-[9px] font-black uppercase tracking-widest transition-all border flex items-center justify-center gap-2 shrink-0 ${
                  filterEmergency 
                  ? 'bg-red-500 text-white border-red-600 shadow-lg shadow-red-500/20' 
                  : 'bg-white/70 dark:bg-slate-900/80 text-slate-400 border-white dark:border-slate-800 hover:border-brand-primary/30'
              }`}
            >
              <AlertCircle size={14} className={filterEmergency ? "animate-pulse" : ""} />
              {filterEmergency ? 'Emergency Active' : 'Emergency Only'}
            </button>
          </div>
        </div>

        {/* VET CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVets.length > 0 ? filteredVets.map((vet, index) => (
            <div 
              key={vet.id} 
              style={{ animationDelay: `${index * 40}ms` }}
              className="group relative p-8 rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer overflow-hidden flex flex-col h-full animate-in fade-in zoom-in"
            >
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-16 h-16 bg-[#FDF8EC] dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center shadow-inner border border-brand-primary/5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 ease-out">
                  <ShieldPlus size={28} className="text-brand-primary" />
                </div>
                
                <div className={`bg-brand-primary/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-brand-primary/20`}>
                  <Star size={10} className="fill-yellow-500 text-yellow-500" />
                  <span className="text-[10px] font-black text-brand-primary tracking-widest">{vet.rating}</span>
                </div>
              </div>

              <div className="flex-1 relative z-10">
                <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tighter uppercase mb-2 leading-none group-hover:text-brand-primary transition-colors duration-300">{vet.name}</h3>
                
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(vet.name + " " + vet.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 dark:text-slate-400 text-[11px] font-medium leading-relaxed mb-4 hover:text-brand-primary transition-colors flex items-start gap-2 group-hover:translate-x-1 duration-300"
                >
                  <MapPin size={12} className="shrink-0 mt-0.5 text-brand-primary" />
                  {vet.address}
                </a>
                
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {vet.tags.map(tag => (
                    <span key={tag} className={`px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter border ${
                        tag === 'Emergency' 
                        ? 'bg-red-500 text-white border-red-500 shadow-sm shadow-red-500/30' 
                        : 'bg-white/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-700'
                    }`}>
                        {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION FOOTER - FIXED OVERLAP */}
              <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between relative z-10 overflow-hidden">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Clinic Hotline</span>
                  <a href={`tel:${vet.phone}`} className="text-sm font-black text-slate-900 dark:text-white hover:text-brand-primary transition-colors tracking-tight">{vet.phone}</a>
                </div>
                
                {/* Text slides left on hover */}
                <a 
                  href={`tel:${vet.phone}`}
                  className="flex items-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-brand-primary group-hover:-translate-x-10 transition-all duration-500"
                >
                  Call Now <PhoneCall className="ml-2 w-3 h-3" />
                </a>
                
                {/* Arrow box appears in the empty space */}
                <div className="absolute -right-12 group-hover:right-0 p-2 bg-slate-900 dark:bg-brand-primary rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg pointer-events-none">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-24 text-center flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-500">
              <Hospital size={48} className="text-slate-200 dark:text-slate-700" />
              <h2 className="text-xl font-black text-slate-400 dark:text-slate-600 uppercase tracking-tighter">No clinics found</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Adjust your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VetDirectory;