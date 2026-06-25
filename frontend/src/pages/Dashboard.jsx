import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext'; 
import { 
  LayoutDashboard, 
  Cat, 
  MessageCircle, 
  ShoppingBag, 
  Users, 
  Stethoscope, 
  Home, 
  Heart, 
  Search,
  ArrowRight,
  Sparkles,
  SearchX,
  Compass
} from 'lucide-react';

const Dashboard = ({ onNavigate }) => {
  useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
      
  const { profile } = useUser();
  const [searchQuery, setSearchQuery] = useState("");

  const catName = profile?.catName || "Friend";

  const features = [
    { title: "Community Feed", icon: <LayoutDashboard className="w-6 h-6 text-blue-500" />, color: "blue", desc: "Share photos and updates of your cat.", target: 'community' },
    { title: "Cat Profile", icon: <Cat className="w-6 h-6 text-purple-500" />, color: "purple", desc: "Manage your cat's digital identity.", target: 'profiles' },
    { title: "Inbox", icon: <MessageCircle className="w-6 h-6 text-emerald-500" />, color: "emerald", desc: "Chat with AI & Pals.", target: 'messages' },
    { title: "Catify Store", icon: <ShoppingBag className="w-6 h-6 text-amber-500" />, color: "amber", desc: "Accessories, merchandises, and more.", target: 'shop' },
    { title: "Paw Pals", icon: <Users className="w-6 h-6 text-indigo-500" />, color: "indigo", desc: "Meet and connect with cat friends.", target: 'pals' },
    { title: "Vet Directory", icon: <Stethoscope className="w-6 h-6 text-rose-500" />, color: "rose", desc: "Find medical help near you.", target: 'vets' },
    { title: "Adoption Center", icon: <Home className="w-6 h-6 text-cyan-500" />, color: "cyan", desc: "Find or list cats for adoption.", target: 'adoption' },
    { title: "Foster Homes", icon: <Heart className="w-6 h-6 text-pink-500" />, color: "pink", desc: "Connect with foster homes.", target: 'foster' },
  ];

  const filteredFeatures = features.filter(f => 
    f.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 pb-10 px-4 sm:px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-primary/10 dark:border-slate-800 pb-8">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
              Dashboard<span className="text-brand-primary">.</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                  Welcome back, {catName}
                </p>
              </div>
            </div>
          </div>

          <div className="relative w-full md:w-80 animate-in fade-in slide-in-from-right duration-700">
            <input 
              type="text" 
              placeholder="Search features..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-full border border-white dark:border-slate-800 outline-none focus:ring-2 focus:ring-brand-primary/10 text-xs font-medium dark:text-white transition-all shadow-sm"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 opacity-50" />
          </div>
        </div>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFeatures.map((item, index) => (
            <div 
              key={index} 
              onClick={() => onNavigate(item.target)}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group relative p-8 rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer overflow-hidden flex flex-col h-full animate-in fade-in zoom-in"
            >
              {/* GLASS GLINT EFFECT */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12"></div>

              {/* DYNAMIC ACCENT GLOW */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 bg-${item.color}-500/5 rounded-full blur-3xl group-hover:bg-${item.color}-500/15 transition-colors duration-700`}></div>

              {/* ICON BOX */}
              <div className="w-16 h-16 bg-[#FDF8EC] dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center mb-8 shadow-inner border border-brand-primary/5 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 ease-out">
                {item.icon}
              </div>
              
              <div className="flex-1 relative z-10">
                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-2 tracking-tighter uppercase group-hover:text-brand-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed mb-6 font-medium">
                  {item.desc}
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-auto relative z-10">
                <div className="flex items-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-brand-primary transition-colors duration-300">
                  Explore <Compass className="ml-2 w-3 h-3 group-hover:rotate-180 transition-transform duration-700" />
                </div>
                
                {/* SMOOTH ARROW ANIMATION */}
                <div className="p-2 bg-slate-900 dark:bg-brand-primary rounded-full opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 shadow-lg">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredFeatures.length === 0 && (
          <div className="text-center py-24 animate-in fade-in zoom-in duration-500">
            <div className="relative inline-block mb-6">
              <SearchX className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto" />
              <Cat className="w-6 h-6 text-slate-400 absolute -bottom-2 -right-2 animate-bounce" />
            </div>
            <h2 className="text-xl font-black text-slate-400 dark:text-slate-600 uppercase tracking-tighter mb-2">No matches found</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Refine your search for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;