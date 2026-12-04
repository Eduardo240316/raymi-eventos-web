import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

export const firebaseConfigured = !environment.firebase.apiKey.startsWith('REEMPLAZAR_');
let app: FirebaseApp | null = null;

function appInstance(): FirebaseApp | null {
  if (!firebaseConfigured) return null;
  app ??= getApps().length ? getApp() : initializeApp(environment.firebase);
  return app;
}

export function firebaseAuth(): Auth | null {
  const current = appInstance();
  return current ? getAuth(current) : null;
}

export function firestoreDb(): Firestore | null {
  const current = appInstance();
  return current ? getFirestore(current) : null;
}

