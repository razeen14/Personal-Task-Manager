import React, { createContext, useContext, useState, useEffect } from 'react';
import auth from '@react-native-firebase/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase persists the session automatically.
    // onAuthStateChanged fires on app start and on login/logout.
    const unsubscribe = auth().onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe; // cleanup listener on unmount
  }, []);

  const signUp = async (email, password) => {
    const credential = await auth().createUserWithEmailAndPassword(email, password);
    return credential.user;
  };

  const signIn = async (email, password) => {
    const credential = await auth().signInWithEmailAndPassword(email, password);
    return credential.user;
  };

  const signOut = async () => {
    await auth().signOut();
  };

  /**
   * Returns a fresh Firebase ID token, refreshing if expired.
   * Attach this as: Authorization: Bearer <token>
   */
  const getIdToken = async () => {
    if (!user) throw new Error('Not authenticated');
    return user.getIdToken(/* forceRefresh */ false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, getIdToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
