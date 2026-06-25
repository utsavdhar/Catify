import React, { useState, useEffect, useRef } from 'react';
import { db, sendNotification } from '../firebase';
import { useUser } from '../context/UserContext'; 
import ConfirmModal from './ConfirmModal';
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  serverTimestamp, where, getDocs, limit, doc, deleteDoc
} from 'firebase/firestore';
import { 
  ChevronLeft, 
  Bot, 
  Users, 
  MessageCircle, 
  Send, 
  Trash2, 
  Cat,
  Sparkles
} from 'lucide-react';

const Inbox = ({ onBack, notify }) => {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    
  const { user, profile } = useUser(); 
  const [activeTab, setActiveTab] = useState('Pals');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [pals, setPals] = useState([]); 
  const [selectedPal, setSelectedPal] = useState(null);
  const scrollRef = useRef(null);

  // Modal State
  const [deleteModal, setDeleteModal] = useState({ show: false, msgId: null });

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Fetch Pals
  useEffect(() => {
    const fetchPals = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, "users"), limit(20));
        const querySnapshot = await getDocs(q);
        const palsList = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .filter(p => p.id !== user.uid);
        setPals(palsList);
      } catch (e) { 
        console.error("Fetch Pals Error:", e); 
      }
    };
    fetchPals();
  }, [user]);

  // Real-time message listener
  useEffect(() => {
    if (!user || activeTab === 'AI' || !selectedPal) {
      setMessages([]);
      return;
    }

    const chatId = [user.uid, selectedPal.id].sort().join("_");
    const q = query(
      collection(db, "messages"),
      where("chatId", "==", chatId),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [activeTab, selectedPal, user]);

  const sendMessage = async () => {
    if (!inputText.trim() || !user || !selectedPal) return;
    
    const currentInput = inputText;
    const chatId = [user.uid, selectedPal.id].sort().join("_");
    setInputText(""); 

    try {
      await addDoc(collection(db, "messages"), {
        chatId: chatId,
        text: currentInput,
        senderId: user.uid,
        createdAt: serverTimestamp(),
        type: 'Pals'
      });

      if (sendNotification) {
        await sendNotification(selectedPal.id, user.uid, profile?.catName || "A Cat", 'message', chatId);
      }
    } catch (error) {
      console.error("Send Error:", error);
      notify("Message failed to send", "error");
    }
  };

  const triggerDelete = (messageId) => {
    setDeleteModal({ show: true, msgId: messageId });
  };

  const confirmUnsend = async () => {
    const messageId = deleteModal.msgId;
    try {
      await deleteDoc(doc(db, "messages", messageId));
      notify("Message unsent", "success");
    } catch (error) {
      notify("Could not unsend message", "error");
    } finally {
      setDeleteModal({ show: false, msgId: null });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8EC] dark:bg-slate-950 transition-colors duration-500 pt-24 pb-10 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER SECTION - RESTORED TO ORIGINAL */}
        <header className="mb-10 flex flex-col items-start border-b border-brand-primary/10 dark:border-slate-800 pb-8 animate-in fade-in slide-in-from-left duration-700">
          <button 
            onClick={onBack} 
            className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 hover:-translate-x-1 transition-transform flex items-center gap-1"
          >
            <ChevronLeft size={14} strokeWidth={3} /> Back to Dashboard
          </button>
          
          <div className="flex w-full flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-tight">
                Inbox<span className="text-brand-primary">.</span>
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="h-px w-8 bg-brand-primary/30"></div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.4em]">
                    Encrypted Meows
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex bg-white/80 dark:bg-slate-900 p-1 rounded-[2rem] border border-white dark:border-slate-800 shadow-xl shrink-0">
              <button onClick={() => {setActiveTab('AI'); setSelectedPal(null);}}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-[1.6rem] text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === 'AI' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                <Bot size={12} /> AI
              </button>
              <button onClick={() => setActiveTab('Pals')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-[1.6rem] text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === 'Pals' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                <Users size={12} /> Pals
              </button>
            </div>
          </div>
        </header>

        {/* WORK AREA - TIGHTENED BELOW HEADER */}
        <div className="flex flex-col md:flex-row gap-4 h-[58vh]"> 
          
          {/* SIDEBAR - TIGHTER PALS LIST */}
          <div className={`${selectedPal ? 'hidden md:block' : 'block'} w-full md:w-64 overflow-y-auto space-y-1 custom-scrollbar pr-2`}>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-4 mb-2">Recent Meowers</p>
            {pals.map(pal => (
              <div key={pal.id} onClick={() => setSelectedPal(pal)}
                className={`group relative p-3 rounded-[1.5rem] cursor-pointer transition-all duration-300 flex items-center gap-3 border ${
                  selectedPal?.id === pal.id 
                  ? 'bg-white dark:bg-slate-900 border-brand-primary shadow-xl translate-x-1' 
                  : 'bg-white/40 dark:bg-slate-900/40 border-transparent hover:bg-white/80'
                }`}>
                
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 overflow-hidden">
                  {pal.profilePic ? (
                    <img src={pal.profilePic} className="w-full h-full object-cover" alt="avatar" />
                  ) : (
                    <Cat size={16} className={selectedPal?.id === pal.id ? 'text-brand-primary' : 'text-slate-300'} />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <span className={`block font-black uppercase text-[10px] truncate ${
                    selectedPal?.id === pal.id ? 'text-brand-primary' : 'text-slate-900 dark:text-white'
                  }`}>
                    {pal.catName || 'User'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Online</span>
                </div>
              </div>
            ))}
          </div>

          {/* MAIN CHAT AREA - COMPACT DESIGN */}
          <div className="flex-1 flex flex-col min-w-0 bg-white/70 dark:bg-slate-900/80 backdrop-blur-3xl rounded-[2rem] border border-white dark:border-slate-800 shadow-2xl overflow-hidden relative">
            
            {activeTab === 'AI' ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-[1.5rem] flex items-center justify-center mb-3">
                  <Bot size={28} className="text-brand-primary" />
                </div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-1">AI Offline</h2>
                <p className="text-[9px] text-slate-500 max-w-[180px] font-bold uppercase tracking-widest leading-relaxed">System upgrade in progress.</p>
              </div>
            ) : (
              <>
                {/* Chat Header - Tighter */}
                <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white/30 dark:bg-slate-900/30 backdrop-blur-md">
                  {selectedPal ? (
                    <div className="flex items-center gap-3">
                      <button onClick={() => setSelectedPal(null)} className="md:hidden text-brand-primary p-1 hover:bg-brand-primary/10 rounded-full transition-all">
                        <ChevronLeft size={18} strokeWidth={3} />
                      </button>
                      <div>
                        <span className="font-black text-xs uppercase text-slate-900 dark:text-white tracking-[0.1em]">{selectedPal.catName}</span>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 rounded-full bg-green-500" />
                          <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest italic">Live</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <span className="font-black text-[9px] uppercase text-slate-300 tracking-[0.4em] mx-auto">Select a chat</span>
                  )}
                </div>

                {/* Messages Body - Reduced Padding and Spacing */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 custom-scrollbar scroll-smooth">
                  {!selectedPal ? (
                    <div className="h-full flex flex-col items-center justify-center opacity-20 text-slate-400">
                      <MessageCircle size={32} strokeWidth={1} className="mb-2" />
                      <p className="text-[9px] font-black uppercase tracking-[0.4em]">Empty</p>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.senderId === user.uid ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-300`}>
                        <div className={`group relative max-w-[85%] sm:max-w-[70%]`}>
                          <div className={`px-4 py-2.5 rounded-[1.5rem] text-[12px] font-medium shadow-sm border ${
                            msg.senderId === user.uid 
                              ? 'bg-slate-900 dark:bg-brand-primary text-white rounded-br-none border-transparent' 
                              : 'bg-white dark:bg-slate-800 dark:text-white rounded-bl-none border-slate-100 dark:border-slate-700'
                          }`}>
                            {msg.text}
                          </div>
                          {msg.senderId === user.uid && (
                            <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                               <button 
                                 onClick={() => triggerDelete(msg.id)}
                                 className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                               >
                                 <Trash2 size={12} />
                               </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Input Area - Tighter and Smaller */}
                {selectedPal && (
                  <div className="p-4 md:p-5 bg-white/60 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex gap-2 items-center backdrop-blur-xl">
                    <div className="flex-1 relative">
                      <input 
                        type="text" value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder={`Meow...`}
                        className="w-full bg-white dark:bg-slate-950 px-4 py-3 rounded-[1.5rem] text-xs outline-none border border-slate-100 dark:border-slate-800 focus:border-brand-primary/20 transition-all dark:text-white shadow-inner font-bold"
                      />
                    </div>
                    <button 
                      onClick={sendMessage} 
                      className="bg-slate-900 dark:bg-brand-primary text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal 
        isOpen={deleteModal.show}
        title="Unsend Message?"
        message="This will remove the message for everyone."
        onConfirm={confirmUnsend}
        onCancel={() => setDeleteModal({ show: false, msgId: null })}
      />
    </div>
  );
};

export default Inbox;