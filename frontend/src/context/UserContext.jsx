import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, collection, query, where } from 'firebase/firestore';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Kill switches for listeners to prevent memory leaks
    let unsubscribeProfile = null;
    let unsubscribeNotifs = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      // 1. Reset state and clean up listeners if user logs out or changes
      if (unsubscribeProfile) unsubscribeProfile();
      if (unsubscribeNotifs) unsubscribeNotifs();

      setUser(currentUser);
      
      if (currentUser) {
        // 2. Listen for Profile Changes (NORMALIZED)
        const profileRef = doc(db, "users", currentUser.uid);
        
        unsubscribeProfile = onSnapshot(profileRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            
            /**
             * THE FIX: Data Normalization
             * You confirmed the DB uses 'profilePic'. 
             * We map it to 'profileImage' here so that all components 
             * (Feed, Profile, Navbar) can use one consistent name.
             */
            const imageSource = data.profilePic || data.profileImage || "";
            
            setProfile({
              ...data,
              profilePic: imageSource,   // Keep original field name
              profileImage: imageSource  // Standardized field name
            });
          } else {
            console.warn("User document not found in Firestore.");
            setProfile(null);
          }
          setLoading(false); 
        }, (err) => {
          console.error("Firestore Profile Sync Error:", err);
          setLoading(false);
        });

        // 3. Listen for Unread Notifications
        const notifQuery = query(
          collection(db, "notifications"),
          where("recipientId", "==", currentUser.uid),
          where("read", "==", false)
        );
        
        unsubscribeNotifs = onSnapshot(notifQuery, (snapshot) => {
          setUnreadCount(snapshot.docs.length);
        });

      } else {
        // User is logged out
        setProfile(null);
        setUnreadCount(0);
        setLoading(false);
      }
    });

    // Final Cleanup on Component Unmount
    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
      if (unsubscribeNotifs) unsubscribeNotifs();
    };
  }, []);

  return (
    <UserContext.Provider value={{ user, profile, unreadCount, loading }}>
      {/* We only render children once loading is false. 
          This prevents "undefined" errors in components that 
          rely on the 'profile' object immediately.
      */}
      {!loading && children}
    </UserContext.Provider>
  );
};

// Custom hook for easy access
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};