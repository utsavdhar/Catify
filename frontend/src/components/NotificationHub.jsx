import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { useUser } from '../context/UserContext'; 
import { 
  collection, query, where, orderBy, onSnapshot, 
  doc, writeBatch, deleteDoc 
} from 'firebase/firestore';
import { 
  ChevronLeft, 
  Trash2, 
  CheckCheck, 
  Heart, 
  MessageSquare, 
  Mail, 
  Bell, 
  Inbox,
  X,
  Loader2,
  Sparkles
} from 'lucide-react';

const NotificationHub = ({ onBack, onNavigateToProfile }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const { user } = useUser();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notifications"),
      where("recipientId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotifications(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const markAllAsRead = async () => {
    const batch = writeBatch(db);
    const unreadNotifications = notifications.filter(n => !n.read);
    if (unreadNotifications.length === 0) return;

    unreadNotifications.forEach((n) => {
      const docRef = doc(db, "notifications", n.id);
      batch.update(docRef, { read: true });
    });
    await batch.commit();
  };

  const deleteNotification = async (id, e) => {
    e.stopPropagation(); 
    try {
      await deleteDoc(doc(db, "notifications", id));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const clearAllNotifications = async () => {
    if (!window.confirm("Purge all notifications?")) return;
    const batch = writeBatch(db);
    notifications.forEach((n) => {
      const docRef = doc(db, "notifications", n.id);
      batch.delete(docRef);
    });
    await batch.commit();
  };

  const getIcon = (type) => {
    switch (type) {
      case 'like': return <Heart className="text-pink-500 fill-pink-500" size={18} />;
      case 'comment': return <MessageSquare className="text-sky-500 fill-sky-500/10" size={18} />;
      case 'message': return <Mail className="text-brand-primary" size={18} />;
      default: return <Bell className="text-slate-400" size={18} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8EC] dark:bg-slate-950 pt-24 pb-20 px-4 transition-colors duration-500">
      <div className="max-w-2xl mx-auto">
        
        {/* REFINED HEADER SECTION */}
        <header className="mb-12 animate-in fade-in slide-in-from-left duration-700">
          <button 
            onClick={onBack} 
            className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 flex items-center gap-1 hover:-translate-x-1 transition-transform"
          >
            <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
                Activity<span className="text-brand-primary">.</span>
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="h-px w-8 bg-brand-primary/30"></div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-brand-primary animate-pulse" />
                  <p className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                    Recent Alerts
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              {notifications.length > 0 && (
                <button 
                  onClick={clearAllNotifications}
                  className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-5 py-3 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-all active:scale-95 shadow-sm"
                >
                  <Trash2 size={12} strokeWidth={3} /> Clear
                </button>
              )}
              {notifications.some(n => !n.read) && (
                <button 
                  onClick={markAllAsRead}
                  className="flex items-center gap-2 text-[9px] font-black text-white uppercase tracking-widest bg-slate-900 dark:bg-brand-primary px-5 py-3 rounded-full shadow-xl shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all"
                >
                  <CheckCheck size={12} strokeWidth={3} /> Mark Read
                </button>
              )}
            </div>
          </div>
        </header>

        {/* NOTIFICATIONS LIST */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 opacity-30">
              <Loader2 className="animate-spin mb-4 text-brand-primary" size={32} />
              <div className="font-black uppercase tracking-[0.3em] text-[10px]">Syncing...</div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center">
              <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner">
                <Inbox size={32} className="opacity-20 text-slate-900 dark:text-white" />
              </div>
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 italic">No new pounces yet</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                onClick={() => onNavigateToProfile(notif.senderId)}
                className={`group relative p-6 rounded-[2.5rem] border transition-all duration-500 ease-out flex items-center gap-5 overflow-hidden will-change-transform ${
                  notif.read 
                    ? 'bg-white/40 dark:bg-slate-900/40 border-transparent hover:bg-white/60 dark:hover:bg-slate-900/60' 
                    : 'bg-white dark:bg-slate-900 border-brand-primary/30 shadow-2xl shadow-brand-primary/5 translate-y-[-2px]'
                }`}
              >
                {/* GLASS GLINT */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent -skew-x-12 pointer-events-none" />

                {/* NEW INDICATOR */}
                {!notif.read && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-brand-primary rounded-r-full shadow-[4px_0_15px_rgba(37,162,190,0.5)]" />
                )}

                <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center border-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                  notif.read ? 'bg-white/50 dark:bg-slate-800 border-white dark:border-slate-700' : 'bg-brand-primary/5 border-brand-primary/20 shadow-inner'
                }`}>
                  {getIcon(notif.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-xs uppercase text-slate-900 dark:text-white truncate tracking-tight">
                      {notif.senderName}
                    </span>
                    {!notif.read && <Sparkles size={12} className="text-brand-primary animate-pulse" />}
                  </div>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 font-medium leading-snug">
                    {notif.type === 'like' && "liked your recent memory."}
                    {notif.type === 'comment' && "shared a thought on your post."}
                    {notif.type === 'message' && "pounced into your inbox."}
                  </p>
                  <span className="text-[9px] font-black text-brand-primary/60 uppercase tracking-widest mt-2 block">
                    {notif.createdAt ? notif.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                  </span>
                </div>

                <button 
                  onClick={(e) => deleteNotification(notif.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-full transition-all active:scale-75"
                >
                  <X size={20} strokeWidth={3} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationHub;