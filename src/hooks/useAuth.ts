import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { User as AppUser } from '../types';
 
export function useAuth() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Get user role from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          const userData = userDoc.data();
          
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            role: userData?.role || 'user', // Default to 'user' if no role is set
          };
          
          setUser(appUser);
        } catch (error) {
          console.error('Error fetching user role:', error);
          // Fallback to basic user info
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            role: 'user',
          };
          setUser(appUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
 
    return unsubscribe;
  }, []);
 
  const signIn = async (email: string, password: string) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result;
  };
 
  const signUp = async (email: string, password: string, role: 'user' | 'owner' = 'user') => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Create user document in Firestore with role
    await setDoc(doc(db, 'users', result.user.uid), {
      email: result.user.email,
      role: role,
      created_at: new Date().toISOString(),
    });
    
    return result;
  };
 
  const logout = () => {
    return signOut(auth);
  };
 
  return {
    user,
    loading,
    signIn,
    signUp,
    logout,
  };
}
 