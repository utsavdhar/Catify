import React, { useState, useEffect } from 'react';
import { db, sendNotification } from '../firebase';
import { useUser } from '../context/UserContext'; 
import ConfirmModal from './ConfirmModal';
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  serverTimestamp, doc, updateDoc, arrayUnion, 
  arrayRemove, deleteDoc 
} from 'firebase/firestore';
import { 
  Camera, Heart, MessageSquare, Trash2, ChevronLeft, 
  X, Cat, SendHorizontal, Loader2, Sparkles 
} from 'lucide-react';

const CommunityFeed = ({ onBack, onNavigateToProfile, notify }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const { user, profile } = useUser();
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postText, setPostText] = useState("");
  const [previewUrl, setPreviewUrl] = useState(null);
  const [compressedImage, setCompressedImage] = useState(""); 
  const [uploading, setUploading] = useState(false);
  const [activeCommentBox, setActiveCommentBox] = useState(null);
  const [commentText, setCommentText] = useState("");

  const [deleteModal, setDeleteModal] = useState({ show: false, postId: null });

  const catName = profile?.catName || "A Cat";

  const formatTime = (timestamp) => {
    if (!timestamp) return "Just now";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return "Just now";
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800; 
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setCompressedImage(canvas.toDataURL('image/jpeg', 0.7));
      };
    };
    reader.readAsDataURL(file);
  };

  const handlePost = async () => {
    if (!postText.trim() && !compressedImage) return;
    if (!user) return;

    setUploading(true);
    try {
      await addDoc(collection(db, "posts"), {
        text: postText,
        image: compressedImage,
        userId: user.uid,
        userName: catName,
        userImage: profile?.profilePic || "", 
        createdAt: serverTimestamp(),
        likes: [],
        comments: []
      });

      setPostText("");
      setPreviewUrl(null);
      setCompressedImage("");
      notify("Memory shared with the pride!", "success");
    } catch (error) {
      notify("Failed to share memory", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleAddComment = async (post) => {
    if (!commentText.trim() || !user) return;
    const postRef = doc(db, "posts", post.id);
    const newComment = {
      id: Date.now(),
      text: commentText,
      userName: catName,
      userImage: profile?.profilePic || "", 
      userId: user.uid,
      createdAt: new Date().toISOString()
    };
    
    setCommentText("");
    await updateDoc(postRef, { comments: arrayUnion(newComment) });
    notify("Meow acknowledged!", "success");
    
    if (post.userId !== user.uid) {
        await sendNotification(post.userId, user.uid, catName, 'comment', post.id);
    }
  };

  const handleLike = async (post) => {
    if (!user) return;
    const postRef = doc(db, "posts", post.id);
    const isLiked = post.likes?.includes(user.uid);

    if (isLiked) {
      await updateDoc(postRef, { likes: arrayRemove(user.uid) });
    } else {
      await updateDoc(postRef, { likes: arrayUnion(user.uid) });
      if (post.userId !== user.uid) {
        await sendNotification(post.userId, user.uid, catName, 'like', post.id);
      }
    }
  };

  const handleDeletePostClick = (postId) => {
    setDeleteModal({ show: true, postId });
  };

  const confirmDelete = async () => {
    try {
      await deleteDoc(doc(db, "posts", deleteModal.postId));
      notify("Memory removed from history", "success");
    } catch (e) {
      notify("Could not delete memory", "error");
    } finally {
      setDeleteModal({ show: false, postId: null });
    }
  };

  return (
    <div className="pt-24 pb-10 px-4 sm:px-6 min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-10 flex flex-col items-start border-b border-brand-primary/10 dark:border-slate-800 pb-8 animate-in fade-in slide-in-from-left duration-700">
          <button 
            onClick={onBack} 
            className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:translate-x-[-4px] transition-transform flex items-center gap-1"
          >
            <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
          </button>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
            Community Feed<span className="text-brand-primary">.</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="h-px w-8 bg-brand-primary/30"></div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
              <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                Explore the latest meows
              </p>
            </div>
          </div>
        </div>

        {/* POST CREATOR */}
        <div className="group relative bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-6 shadow-sm border border-white dark:border-slate-800 mb-10 overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none"></div>
          
          <textarea 
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder={`What's ${catName} doing?`}
            className="relative z-10 w-full bg-[#FDF8EC]/50 dark:bg-slate-800/50 dark:text-white p-6 rounded-[1.8rem] outline-none h-32 mb-6 font-medium border border-transparent focus:border-brand-primary/20 transition-all resize-none text-sm"
          />

          {previewUrl && (
            <div className="relative w-24 h-24 mb-6 animate-in zoom-in">
              <img src={previewUrl} className="w-full h-full object-cover rounded-[1.2rem] border-2 border-brand-primary shadow-md" alt="Preview" />
              <button 
                onClick={() => {setPreviewUrl(null); setCompressedImage("");}} 
                className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg"
              >
                <X size={12} strokeWidth={3} />
              </button>
            </div>
          )}

          {/* ACTION BUTTONS - BOTH FULL WIDTH ON MOBILE */}
          <div className="relative z-10 flex flex-wrap gap-4 justify-between items-center">
            <label className="cursor-pointer flex items-center justify-center gap-3 bg-white dark:bg-slate-800 px-8 py-4 rounded-full border border-slate-100 dark:border-slate-700 hover:border-brand-primary/40 shadow-sm transition-all group/btn w-full sm:w-auto">
              <Camera size={18} className="text-brand-primary" />
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Add Memory</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
            
            <button 
              onClick={handlePost} 
              disabled={uploading} 
              className="w-full sm:w-auto flex-1 sm:flex-none bg-slate-900 dark:bg-brand-primary text-white px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-lg active:scale-95 transition-all disabled:opacity-50 min-w-[120px]"
            >
              {uploading ? "Sharing..." : "Post"}
            </button>
          </div>
        </div>

        {/* FEED SECTION */}
        <div className="space-y-8">
          {loading ? (
             <div className="text-center py-20 opacity-20">
               <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-primary" />
             </div>
          ) : posts.map(post => {
            const isMyPost = post.userId === user?.uid;
            const displayImage = isMyPost ? profile?.profilePic : post.userImage;
            const isLiked = post.likes?.includes(user?.uid);

            return (
              <div key={post.id} className="group relative bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm transition-all duration-500 hover:shadow-xl">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3 cursor-pointer group/user" onClick={() => onNavigateToProfile(post.userId)}>
                      <div className="w-12 h-12 bg-[#FDF8EC] dark:bg-slate-800 rounded-[1.2rem] flex items-center justify-center border border-white dark:border-slate-700 overflow-hidden">
                        {displayImage ? (
                          <img src={displayImage} className="w-full h-full object-cover" alt="pfp" />
                        ) : (
                          <Cat size={20} className="text-slate-300 dark:text-slate-600" />
                        )}
                      </div>
                      <div>
                        <span className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-[0.2em]">{post.userName}</span>
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{formatTime(post.createdAt)}</p>
                      </div>
                    </div>
                    {isMyPost && (
                      <button onClick={() => handleDeletePostClick(post.id)} className="text-slate-200 hover:text-red-500 transition-colors p-2">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 mb-6 italic text-sm leading-relaxed border-l-2 border-brand-primary/10 pl-4">
                    "{post.text}"
                  </p>
                  
                  {post.image && (
                    <div className="relative overflow-hidden rounded-[1.8rem] mb-6 bg-slate-50 dark:bg-slate-950 flex justify-center border border-slate-50 dark:border-slate-800">
                      <img src={post.image} className="w-full h-auto max-h-[500px] object-contain transition-transform duration-1000 group-hover:scale-[1.03]" alt="PostContent" />
                    </div>
                  )}
                  
                  <div className="flex items-center gap-8 pt-4 border-t border-slate-50 dark:border-slate-800/50">
                    <button onClick={() => handleLike(post)} className={`flex items-center gap-2 transition-all ${isLiked ? 'text-red-500' : 'text-slate-300 hover:text-red-400'}`}>
                      <Heart size={20} fill={isLiked ? "currentColor" : "none"} strokeWidth={isLiked ? 0 : 2} />
                      <span className="text-[10px] font-black">{post.likes?.length || 0}</span>
                    </button>
                    <button onClick={() => setActiveCommentBox(activeCommentBox === post.id ? null : post.id)} className={`flex items-center gap-2 transition-all ${activeCommentBox === post.id ? 'text-brand-primary' : 'text-slate-300'}`}>
                      <MessageSquare size={20} fill={activeCommentBox === post.id ? "currentColor" : "none"} strokeWidth={activeCommentBox === post.id ? 0 : 2} />
                      <span className="text-[10px] font-black">{post.comments?.length || 0}</span>
                    </button>
                  </div>

                  {activeCommentBox === post.id && (
                    <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
                      <div className="flex gap-3">
                        <input 
                          type="text" 
                          value={commentText} 
                          onChange={(e) => setCommentText(e.target.value)} 
                          placeholder="Write a comment..." 
                          className="flex-1 bg-[#FDF8EC]/50 dark:bg-slate-800/50 p-4 rounded-full text-xs outline-none dark:text-white border border-transparent focus:border-brand-primary/20 transition-all" 
                        />
                        <button onClick={() => handleAddComment(post)} className="bg-brand-primary text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg active:scale-90 transition-transform">
                          <SendHorizontal size={16} strokeWidth={3} />
                        </button>
                      </div>
                      
                      <div className="max-h-64 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                        {post.comments?.slice().reverse().map(comment => (
                          <div key={comment.id} className="bg-slate-50/50 dark:bg-slate-800/20 p-5 rounded-[1.5rem] border border-white dark:border-slate-700/30">
                            <p className="text-[8px] font-black text-brand-primary uppercase tracking-[0.2em] mb-1">{comment.userName}</p>
                            <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium italic">"{comment.text}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConfirmModal 
        isOpen={deleteModal.show}
        title="Delete Post?"
        message="This memory will be permanently removed from the pride's feed."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ show: false, postId: null })}
      />
    </div>
  );
};

export default CommunityFeed;