'use client';

import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { Firestore } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import type { UserProfile } from '@/types';

export const createUserProfile = (
  firestore: Firestore,
  user: User,
  additionalData: { firstName: string; lastName: string }
) => {
  if (!user.email) {
    throw new Error("User must have an email to create a profile.");
  }

  const userRef = doc(firestore, 'users', user.uid);
  const data: UserProfile = {
    id: user.uid,
    firstName: additionalData.firstName,
    lastName: additionalData.lastName,
    email: user.email,
    isTutor: false,
  };

  setDocumentNonBlocking(userRef, data, { merge: true });
};
