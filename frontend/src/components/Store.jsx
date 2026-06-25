import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Search, 
  ShoppingBag, 
  Package, 
  UtensilsCrossed,
  ImageOff,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const Store = ({ onBack, notify }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [activeCategory, setActiveCategory] = useState('Merchandise');
  const [searchQuery, setSearchQuery] = useState('');

  const products = [
    { id: 1, category: 'Merchandise', name: 'Catify Signature Hoodie', price: 20, image: '/products/hoodie.PNG', variants: ['Midnight Black', 'Teal'] },
    { id: 2, category: 'Merchandise', name: 'Premium Logo Tee', price: 8, image: '/products/tee.PNG', variants: ['S', 'M', 'L'] },
    { id: 3, category: 'Merchandise', name: 'Minimalist Catify Mug', price: 8, image: '/products/mug.PNG', variants: ['Matte Black'] },
    { id: 4, category: 'Merchandise', name: 'Branded Keychain', price: 7, image: '/products/keychain.PNG', variants: ['Silver'] },
    { id: 5, category: 'Accessories', name: 'Lux Leather Collar', price: 7, image: '/products/collar.PNG', variants: ['Medium', 'Large'] },
    { id: 7, category: 'Accessories', name: 'Modern Play House', price: 70, image: '/products/house.PNG', variants: ['Compact'] },
    { id: 9, category: 'Accessories', name: 'Gourmet Cat food', price: 7, image: '/products/food.PNG', variants: ['Salmon', 'Chicken'] },
  ];

  const filteredProducts = products.filter(p => 
    p.category === activeCategory && 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBuy = (e) => {
    e.stopPropagation();
    notify("Checkout feature will be available soon! 🐾", "info");
  };

  return (
    <div className="pt-24 pb-10 px-4 sm:px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* REFINED HEADER SECTION */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-primary/10 dark:border-slate-800 pb-8 animate-in fade-in slide-in-from-left duration-700">
          <div>
            <button 
              onClick={onBack} 
              className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:-translate-x-1 transition-transform flex items-center gap-1"
            >
              <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
            </button>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
              Catify Store<span className="text-brand-primary">.</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                  For Modern Day Meows
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="relative w-full md:w-80 animate-in fade-in slide-in-from-right duration-700">
            <input 
              type="text" 
              placeholder="Search gear..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-full border border-white dark:border-slate-800 outline-none focus:ring-2 focus:ring-brand-primary/10 text-xs font-medium dark:text-white transition-all shadow-sm"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 opacity-50" />
          </div>
        </div>

        {/* CATEGORY TABS - FULL WIDTH ON MOBILE */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10 animate-in fade-in duration-700">
          {['Merchandise', 'Accessories'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all border flex items-center justify-center sm:justify-start gap-2 ${
                activeCategory === cat 
                ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-[1.02] sm:scale-105' 
                : 'bg-white/50 dark:bg-slate-900/50 text-slate-400 border-white dark:border-slate-800 hover:border-brand-primary/30'
              }`}
            >
              {cat === 'Merchandise' ? <ShoppingBag size={14} /> : <UtensilsCrossed size={14} />}
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              style={{ animationDelay: `${index * 40}ms` }}
              className="group relative p-6 rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer overflow-hidden flex flex-col h-full animate-in fade-in zoom-in"
            >
              {/* GLASS GLINT EFFECT */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>

              {/* IMAGE BOX */}
              <div className="aspect-square bg-[#FDF8EC] dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center mb-6 shadow-inner border border-brand-primary/5 group-hover:scale-[1.02] transition-all duration-500 ease-out overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onLoad={(e) => e.target.classList.add('opacity-100')}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none' }} className="absolute inset-0 items-center justify-center flex-col gap-2 bg-slate-100 dark:bg-slate-800">
                  <ImageOff size={32} className="text-slate-300" />
                </div>
              </div>

              {/* PRODUCT INFO */}
              <div className="flex-1 relative z-10">
                <h3 className="text-lg font-black text-slate-800 dark:text-white mb-2 tracking-tighter uppercase group-hover:text-brand-primary transition-colors duration-300">
                  {product.name}
                </h3>
                
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {product.variants.map(v => (
                    <span key={v} className="px-2.5 py-1 bg-white/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 rounded-full text-[8px] font-black uppercase tracking-tighter border border-slate-100 dark:border-slate-700">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              {/* PRICE & BUTTON */}
              <div className="flex items-center justify-between mt-auto relative z-10 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Price</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">${product.price}</span>
                </div>
                
                <button 
                  onClick={handleBuy}
                  className="flex items-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:opacity-0 transition-opacity duration-300"
                >
                  Buy Now <ArrowRight className="ml-2 w-3 h-3" />
                </button>
                
                <div className="absolute right-0 p-3 bg-slate-900 dark:bg-brand-primary rounded-full opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg pointer-events-none">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 animate-in fade-in zoom-in duration-500">
            <Package size={48} className="text-slate-200 dark:text-slate-800 mx-auto mb-4" />
            <h2 className="text-xl font-black text-slate-400 dark:text-slate-600 uppercase tracking-tighter">No gear found</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Try a different search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Store;