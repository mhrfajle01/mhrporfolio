import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';
import { COLLECTIONS } from './firestoreService';

function withTimeout(promise, ms = 10000, label = 'Request') {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out. Check your internet connection and that Firestore Database is created in Firebase Console.`)), ms)
    ),
  ]);
}

export async function createFirstAdmin(email, password) {
  let user;
  try {
    const cred = await withTimeout(
      createUserWithEmailAndPassword(auth, email, password),
      10000,
      'Auth signup'
    );
    user = cred.user;
  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      const setupDoc = await getDoc(doc(db, COLLECTIONS.SETTINGS, 'adminSetup'));
      if (setupDoc.exists() && setupDoc.data().initialized) {
        throw new Error('Admin already exists. Please use Sign In.');
      }
      const cred = await withTimeout(
        signInWithEmailAndPassword(auth, email, password),
        10000,
        'Auth sign in'
      );
      user = cred.user;
    } else {
      throw err;
    }
  }

  await withTimeout(
    setDoc(doc(db, COLLECTIONS.USERS, user.uid), {
      email,
      role: 'admin',
      createdAt: serverTimestamp(),
    }),
    10000,
    'Firestore user creation'
  );
  await withTimeout(
    setDoc(doc(db, COLLECTIONS.SETTINGS, 'adminSetup'), {
      initialized: true,
      createdAt: serverTimestamp(),
    }),
    10000,
    'Firestore setup'
  );
  return user;
}

export async function loginAdmin(email, password) {
  const cred = await withTimeout(
    signInWithEmailAndPassword(auth, email, password),
    10000,
    'Auth sign in'
  );
  const isAdmin = await withTimeout(
    checkAdminRole(cred.user.uid),
    10000,
    'Firestore admin check'
  );
  if (!isAdmin) {
    await signOut(auth);
    throw new Error('Unauthorized: This account does not have administrator privileges.');
  }
  return cred.user;
}

export async function logoutAdmin() {
  await signOut(auth);
}

export async function checkAdminRole(uid) {
  if (!uid) return false;
  const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  return userDoc.exists() && userDoc.data().role === 'admin';
}

export function subscribeAuth(callback) {
  if (!auth) {
    // No Firebase auth configured – treat as "no user logged in"
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}
