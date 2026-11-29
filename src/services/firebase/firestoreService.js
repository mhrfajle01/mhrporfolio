import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

export const COLLECTIONS = {
  USERS: 'users',
  PROFILE: 'profile',
  PROJECTS: 'projects',
  SKILLS: 'skills',
  EXPERIENCES: 'experiences',
  EDUCATION: 'education',
  SERVICES: 'services',
  TESTIMONIALS: 'testimonials',
  BLOGS: 'blogs',
  MESSAGES: 'messages',
  SETTINGS: 'settings',
  ANALYTICS: 'analytics',
};

export async function getAllDocs(collectionName, sortField = 'createdAt', sortDir = 'desc') {
  if (!db) return [];
  const ref = collection(db, collectionName);
  const q = sortField ? query(ref, orderBy(sortField, sortDir)) : ref;
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getPublishedDocs(collectionName, sortField = 'createdAt', sortDir = 'desc') {
  if (!db) return [];
  const ref = collection(db, collectionName);
  const q = query(ref, where('published', '==', true), orderBy(sortField, sortDir));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getDocById(collectionName, id) {
  if (!db) return null;
  const ref = doc(db, collectionName, id);
  const snap = await getDoc(ref);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getDocBySlug(collectionName, slug) {
  if (!db) return null;
  const ref = collection(db, collectionName);
  const q = query(ref, where('slug', '==', slug), where('published', '==', true));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const first = snap.docs[0];
  return { id: first.id, ...first.data() };
}

export async function createDoc(collectionName, data) {
  if (!db) throw new Error('Firebase is not configured');
  const ref = collection(db, collectionName);
  const payload = {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const docRef = await addDoc(ref, payload);
  return docRef.id;
}

export async function upsertDoc(collectionName, id, data) {
  if (!db) throw new Error('Firebase is not configured');
  const ref = doc(db, collectionName, id);
  const payload = {
    ...data,
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, payload, { merge: true });
  return id;
}

export async function updateDocById(collectionName, id, data) {
  if (!db) throw new Error('Firebase is not configured');
  const ref = doc(db, collectionName, id);
  await updateDoc(ref, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteDocById(collectionName, id) {
  if (!db) throw new Error('Firebase is not configured');
  const ref = doc(db, collectionName, id);
  await deleteDoc(ref);
}

export function subscribeToCollection(collectionName, callback, sortField = 'createdAt', sortDir = 'desc') {
  if (!db) { callback([]); return () => {}; }
  const ref = collection(db, collectionName);
  const q = sortField ? query(ref, orderBy(sortField, sortDir)) : ref;
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(items);
  });
}
