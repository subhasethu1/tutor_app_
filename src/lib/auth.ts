'use client';

import { getAuth, signOut as firebaseSignOut } from 'firebase/auth';
import { initializeFirebase } from '@/firebase';

export const signOut = () => {
  const { auth } = initializeFirebase();
  return firebaseSignOut(auth);
};
