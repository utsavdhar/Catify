import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmNFVZDSdohfIj2hUg2JKy7hVbrHRUtL4",
  authDomain: "catify-f5584.firebaseapp.com",
  projectId: "catify-f5584",
  storageBucket: "catify-f5584.firebasestorage.app",
  messagingSenderId: "327887023665",
  appId: "1:327887023665:web:751701f7d034d8600c6f10"
};

const app = initializeApp(firebaseConfig);

// Export instances
export const auth = getAuth(app);
export const db = getFirestore(app);

/**
 * Global helper to trigger notifications across the app
 */
export const sendNotification = async (recipientId, senderId, senderName, type, relatedId) => {
  // Logic: Prevent users from notifying themselves
  if (recipientId === senderId) return;

  try {
    await addDoc(collection(db, "notifications"), {
      recipientId,      // The person receiving (e.g., Cherry)
      senderId,         // The person acting (e.g., Cheese)
      senderName,       // "Cheese"
      type,             // "message", "like", or "comment"
      relatedId,        // The Post ID or Chat ID
      read: false,      // New notifications are unread by default
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error sending notification:", error);
  }
};