import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { useUser } from '../context/UserContext'; 
import ConfirmModal from './ConfirmModal';
import { 
  doc, getDoc, updateDoc, collection, query, 
  where, getDocs, orderBy, deleteDoc 
} from 'firebase/firestore';
import { 
  ChevronLeft, 
  UserPen, 
  Image as ImageIcon, 
  MessageSquare, 
  Camera, 
  Trash2, 
  X,
  Cat as CatIcon,
  Loader2,
  Heart,
  Sparkles
} from 'lucide-react';

const CatProfile = ({ onBack, targetUserId, notify }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const { user: currentUser, refreshProfile } = useUser();
  
  const [profile, setProfile] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('photos');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [deleteModal, setDeleteModal] = useState({ show: false, postId: null });

  const profileId = targetUserId || currentUser?.uid;
  const isOwnProfile = !targetUserId || targetUserId === currentUser?.uid;

  const [editName, setEditName] = useState('');
  const [editBreed, setEditBreed] = useState('');
  const [editPic, setEditPic] = useState('');

  useEffect(() => {
    if (!profileId) return;
    setLoading(true);
    fetchData();
  }, [profileId]); 

  const fetchData = async () => {
    try {
      const userRef = doc(db, "users", profileId);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const data = userSnap.data();
        setProfile(data);
        if (isOwnProfile) {
          setEditName(data.catName || '');
          setEditBreed(data.catBreed || '');
          setEditPic(data.profilePic || data.profileImage || '');
        }
      }

      const q = query(
        collection(db, "posts"),
        where("userId", "==", profileId),
        orderBy("createdAt", "desc")
      );
      const querySnapshot = await getDocs(q);
      setUserPosts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) { 
      console.error(e); 
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (postId) => {
    setDeleteModal({ show: true, postId });
  };

  const confirmDeletion = async () => {
    const postId = deleteModal.postId;
    try {
      await deleteDoc(doc(db, "posts", postId));
      setUserPosts(prev => prev.filter(p => p.id !== postId));
      notify("Memory removed successfully", "success");
    } catch (error) {
      notify("Failed to delete", "error");
    } finally {
      setDeleteModal({ show: false, postId: null });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target.result;
      if (file.size > 500000) { 
        const img = new Image();
        img.src = base64Data;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 600; 
          const scaleSize = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setEditPic(canvas.toDataURL('image/jpeg', 0.7));
        };
      } else {
        setEditPic(base64Data);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async () => {
    if (!currentUser?.uid) return;
    try {
      const userRef = doc(db, "users", currentUser.uid);
      const updatedData = {
        catName: editName,
        catBreed: editBreed,
        profilePic: editPic,
        profileImage: editPic 
      };
      await updateDoc(userRef, updatedData);
      setProfile(prev => ({ ...prev, ...updatedData }));
      if (refreshProfile) await refreshProfile(); 
      setIsEditing(false);
      notify("Identity updated!", "success");
    } catch (e) { 
      notify("Update failed", "error");
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FDF8EC] dark:bg-slate-950">
      <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
    </div>
  );

  return (
    <div className="pt-24 pb-12 px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER SECTION - Standardized to match Feed/Directory */}
        <div className="mb-10 flex flex-col items-start border-b border-brand-primary/10 dark:border-slate-800 pb-8 animate-in fade-in slide-in-from-left duration-700">
          <button 
            onClick={onBack} 
            className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:translate-x-[-4px] transition-transform flex items-center gap-1"
          >
            <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
          </button>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
            {isOwnProfile ? "Cat Profile" : "User Profile"}<span className="text-brand-primary">.</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="h-px w-8 bg-brand-primary/30"></div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
              <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                {isOwnProfile ? "Manage your feline identity" : `Viewing ${profile?.catName}'s world`}
              </p>
            </div>
          </div>
        </div>

        {/* PROFILE IDENTITY CARD */}
        <div className="group relative bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white dark:border-slate-800 mb-10 overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
            <div className="w-36 h-36 bg-white dark:bg-slate-800 rounded-[2.2rem] p-1.5 shadow-xl">
              <div className="w-full h-full rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-700 flex items-center justify-center border border-slate-50 dark:border-slate-600">
                {(profile?.profilePic || profile?.profileImage) ? (
                  <img src={profile.profilePic || profile.profileImage} className="w-full h-full object-cover" alt="Profile" />
                ) : (
                  <CatIcon size={48} className="text-slate-300" />
                )}
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-2 leading-none">
                {profile?.catName || "Mysterious Cat"}
              </h2>
              <p className="text-brand-primary font-bold text-[11px] uppercase tracking-[0.4em] mb-6">
                {profile?.catBreed || "Noble Breed"}
              </p>
              
              {isOwnProfile && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-slate-900 dark:bg-brand-primary text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto md:mx-0"
                >
                  <UserPen size={14} /> Edit Identity
                </button>
              )}
            </div>

            <div className="flex gap-10 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 pt-8 md:pt-0 md:pl-12">
              <div className="text-center">
                <p className="text-3xl font-black text-slate-900 dark:text-white">{userPosts.filter(p => !p.image).length}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Updates</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-slate-900 dark:text-white">{userPosts.filter(p => p.image).length}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Photos</p>
              </div>
            </div>
          </div>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex justify-center gap-12 mb-10 border-b border-slate-100 dark:border-slate-800/50">
          <button 
            onClick={() => setActiveTab('photos')} 
            className={`pb-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-2 relative ${activeTab === 'photos' ? 'text-brand-primary' : 'text-slate-400'}`}
          >
            <ImageIcon size={16} /> Visuals
            {activeTab === 'photos' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('updates')} 
            className={`pb-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-2 relative ${activeTab === 'updates' ? 'text-brand-primary' : 'text-slate-400'}`}
          >
            <MessageSquare size={16} /> Log
            {activeTab === 'updates' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-t-full" />}
          </button>
        </div>

        {/* CONTENT GRID */}
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          {activeTab === 'photos' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {userPosts.filter(p => p.image).map((post) => (
                <div key={post.id} className="group relative aspect-square rounded-[2rem] overflow-hidden bg-white dark:bg-slate-900 border border-white dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Gallery" />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
                    <div className="flex items-center gap-6 text-white scale-90">
                      <div className="flex flex-col items-center"><Heart size={20} className="fill-brand-primary stroke-brand-primary" /><span className="text-[10px] font-black">{post.likes?.length || 0}</span></div>
                      <div className="flex flex-col items-center"><MessageSquare size={20} className="fill-white/20" /><span className="text-[10px] font-black">{post.comments?.length || 0}</span></div>
                    </div>
                    {isOwnProfile && (
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteClick(post.id); }} className="p-3 bg-red-500 rounded-full hover:scale-110 active:scale-90 transition-all"><Trash2 size={16} className="text-white" /></button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6 max-w-2xl mx-auto">
              {userPosts.filter(p => !p.image).map(post => (
                <div key={post.id} className="group p-8 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white dark:border-slate-800 rounded-[2.2rem] relative transition-all duration-500 hover:shadow-lg">
                  <p className="text-slate-700 dark:text-slate-200 italic text-base leading-relaxed">"{post.text}"</p>
                  {isOwnProfile && (
                    <button onClick={() => handleDeleteClick(post.id)} className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"><Trash2 size={18} /></button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* COMPACT EDIT MODAL */}
      {isEditing && (
        <div className="fixed inset-0 z-[200] bg-slate-950/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-[360px] rounded-[2.5rem] p-8 shadow-2xl relative border border-white/20 dark:border-slate-800">
            <button onClick={() => setIsEditing(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><X size={20} /></button>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter">Edit Identity<span className="text-brand-primary">.</span></h3>
            
            <div className="space-y-6">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-[1.8rem] mb-3 overflow-hidden border border-brand-primary/20 flex items-center justify-center relative group cursor-pointer">
                  {editPic ? <img src={editPic} className="w-full h-full object-cover" alt="Preview" /> : <CatIcon size={24} className="text-slate-300" />}
                  <label className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                    <Camera size={20} className="text-white" />
                    <input type="file" onChange={handleFileChange} className="hidden" accept="image/*" />
                  </label>
                </div>
                <p className="text-[8px] font-black text-brand-primary uppercase tracking-widest">Update Photo</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[9px] font-black text-slate-400 uppercase ml-4 tracking-widest">Name</p>
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full p-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white rounded-2xl outline-none text-sm border border-transparent focus:border-brand-primary/20 transition-all" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-[9px] font-black text-slate-400 uppercase ml-4 tracking-widest">Breed</p>
                  <input value={editBreed} onChange={(e) => setEditBreed(e.target.value)} className="w-full p-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white rounded-2xl outline-none text-sm border border-transparent focus:border-brand-primary/20 transition-all" />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsEditing(false)} className="flex-1 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Cancel</button>
              <button onClick={handleSaveProfile} className="flex-[2] py-4 bg-slate-900 dark:bg-brand-primary text-white rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal 
        isOpen={deleteModal.show}
        title="Remove Memory?"
        message="This action will permanently delete this post from your heritage log."
        onConfirm={confirmDeletion}
        onCancel={() => setDeleteModal({ show: false, postId: null })}
      />
    </div>
  );
};

export default CatProfile;