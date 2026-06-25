import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  serverTimestamp, doc, deleteDoc, getDoc 
} from 'firebase/firestore';
import { 
  ChevronLeft, 
  Home, 
  HeartHandshake, 
  Camera, 
  X, 
  Trash2, 
  Mail, 
  ArrowRight,
  SendHorizontal,
  Info,
  Sparkles,
  PawPrint
} from 'lucide-react';

const AdoptionListing = ({ onBack }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const [listings, setListings] = useState([]);
  const [text, setText] = useState("");
  const [type, setType] = useState("Available"); 
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [catName, setCatName] = useState("A Cat");

  useEffect(() => {
    const fetchCatData = async () => {
      if (!auth.currentUser) return;
      const userSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (userSnap.exists()) {
        setCatName(userSnap.data().catName);
      }
    };
    fetchCatData();

    const q = query(collection(db, "adoptions"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setListings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handlePost = async () => {
    if (!text.trim()) return;
    setUploading(true);
    try {
      let imageUrl = "";
      if (selectedFile) {
        const formData = new FormData();
        formData.append('image', selectedFile);
        const res = await fetch('http://localhost:5000/api/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        imageUrl = data.imageUrl;
      }

      await addDoc(collection(db, "adoptions"), {
        text,
        type,
        image: imageUrl,
        userId: auth.currentUser.uid,
        userEmail: auth.currentUser.email,
        userName: catName,
        createdAt: serverTimestamp(),
      });

      setText("");
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Remove this listing?")) {
      await deleteDoc(doc(db, "adoptions", id));
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500 pt-24 pb-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-10 flex flex-col items-start border-b border-brand-primary/10 dark:border-slate-800 pb-8 animate-in fade-in slide-in-from-left duration-700">
          <button 
            onClick={onBack} 
            className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:translate-x-[-4px] transition-transform flex items-center gap-1"
          >
            <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
          </button>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
            Adoption Center<span className="text-brand-primary">.</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="h-px w-8 bg-brand-primary/30"></div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
              <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">Connect with local adopters</p>
            </div>
          </div>
        </div>

        {/* POST CREATOR CARD - SYNCED WITH COMMUNITY FEED DESIGN */}
        <div className="group relative bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-white dark:border-slate-800 mb-12 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:shadow-xl hover:-translate-y-1">
          
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-primary/5 rounded-full blur-3xl group-hover:bg-brand-primary/15 transition-colors duration-700 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3 mb-6">
            <button 
              onClick={() => setType("Available")}
              className={`flex-1 py-4 rounded-[1.2rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${type === "Available" ? 'bg-slate-900 text-white shadow-xl' : 'bg-[#FDF8EC]/80 dark:bg-slate-800 text-slate-400'}`}
            >
              <Home size={14} /> Seeking a Home
            </button>
            <button 
              onClick={() => setType("Looking")}
              className={`flex-1 py-4 rounded-[1.2rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${type === "Looking" ? 'bg-brand-primary text-white shadow-xl' : 'bg-[#FDF8EC]/80 dark:bg-slate-800 text-slate-400'}`}
            >
              <HeartHandshake size={14} /> Ready to Adopt
            </button>
          </div>
          
          <div className="relative z-10">
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={type === "Available" ? `Describe the personality, age, and needs...` : "What kind of feline friend are you looking for?"}
              className="w-full bg-[#FDF8EC]/50 dark:bg-slate-800/50 dark:text-white p-6 rounded-[1.8rem] outline-none h-32 mb-6 font-medium border border-transparent focus:border-brand-primary/20 transition-all resize-none text-sm"
            />
            <PawPrint className="absolute bottom-10 right-8 text-brand-primary/5 w-12 h-12 rotate-12 pointer-events-none" />
          </div>

          {previewUrl && (
            <div className="relative w-24 h-24 mb-6 group/preview animate-in zoom-in">
              <img src={previewUrl} className="w-full h-full object-cover rounded-[1.2rem] border-2 border-brand-primary shadow-md" alt="preview" />
              <button onClick={() => {setSelectedFile(null); setPreviewUrl(null);}} className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <X size={12} strokeWidth={3} />
              </button>
            </div>
          )}

          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <label className="w-full sm:w-auto cursor-pointer flex items-center justify-center gap-3 bg-white dark:bg-slate-800 px-6 py-4 rounded-full border border-slate-100 dark:border-slate-700 hover:border-brand-primary/40 shadow-sm active:scale-95 transition-all duration-500 group/btn">
              <Camera size={18} className="text-brand-primary group-hover/btn:rotate-12 transition-transform" />
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Add Photo</span>
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
            
            <button 
              onClick={handlePost}
              disabled={uploading}
              className="w-full sm:w-auto bg-slate-900 dark:bg-brand-primary text-white px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-[1.05] active:scale-95 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 opacity-100"
            >
              {uploading ? "Publishing..." : "Publish Listing"}
              <SendHorizontal size={14} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* LISTINGS FEED */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {listings.map((item, index) => (
            <div 
              key={item.id} 
              style={{ animationDelay: `${index * 50}ms` }}
              className="group relative bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col transition-all duration-500 hover:shadow-xl animate-in fade-in slide-in-from-bottom-4"
            >
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none z-20"></div>

              {item.image && (
                <div className="h-64 relative overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Cat" />
                  <div className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-md flex items-center gap-1.5 border border-white/20 ${item.type === 'Available' ? 'bg-slate-900/70' : 'bg-brand-primary/70'}`}>
                    {item.type === 'Available' ? <Home size={10} /> : <HeartHandshake size={10} />}
                    {item.type === 'Available' ? 'Available' : 'Seeking'}
                  </div>
                </div>
              )}
              
              <div className="p-8 flex-1 flex flex-col relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-primary mb-1">Posted by {item.userName}</span>
                    <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">{item.createdAt?.toDate().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  {item.userId === auth.currentUser?.uid && (
                    <button onClick={() => handleDelete(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-2">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 font-medium text-base italic flex-1 border-l-2 border-brand-primary/10 pl-4">"{item.text}"</p>
                
                <div className="mt-auto relative overflow-hidden group/btn-container">
                  <a 
                    href={`mailto:${item.userEmail}?subject=Catify Adoption Inquiry`}
                    className="flex items-center justify-between w-full py-4 px-6 bg-[#FDF8EC] dark:bg-slate-800 text-slate-900 dark:text-white rounded-[1.2rem] text-[9px] font-black uppercase tracking-[0.2em] hover:bg-brand-primary hover:text-white transition-all duration-500 group-hover:-translate-y-1 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Mail size={14} />
                      <span>Send Inquiry</span>
                    </div>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdoptionListing;