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
        try {
          // Get user role from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          let userData = userDoc.data();
          
          // If no user document exists, create one with default role based on email
          if (!userData) {
            const defaultRole = firebaseUser.email?.includes('owner') ? 'owner' : 'user';
            userData = {
              email: firebaseUser.email,
              role: defaultRole,
              created_at: new Date().toISOString(),
            };
            
            // Create the user document
            await setDoc(doc(db, 'users', firebaseUser.uid), userData);
          }
          
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            role: userData.role || 'user',
          };
          
          setUser(appUser);
        } catch (error) {
          console.error('Error fetching user role:', error);
          
          // Fallback: determine role based on email pattern
          const fallbackRole = firebaseUser.email?.includes('owner') ? 'owner' : 'user';
          const appUser: AppUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            role: fallbackRole,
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
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result;
    } catch (error: any) {
      console.error('Sign in error:', error);
      throw new Error(getAuthErrorMessage(error.code));
    }
  };
 
  const signUp = async (email: string, password: string, role: 'user' | 'owner' = 'user') => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Create user document in Firestore with role
      const userData = {
        email: result.user.email,
        role: role,
        created_at: new Date().toISOString(),
      };
      
      await setDoc(doc(db, 'users', result.user.uid), userData);
      console.log('User created with role:', role); // Debug log
      
      return result;
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw new Error(getAuthErrorMessage(error.code));
    }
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

function getAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please sign in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    default:
      return 'An error occurred during authentication. Please try again.';
  }
}