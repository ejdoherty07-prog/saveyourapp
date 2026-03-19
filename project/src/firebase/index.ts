'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

// This function handles the "Heartbeat" of our Firebase connection.
// It ensures we don't try to connect twice and provides the Auth and Firestore tools.
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      // In production, Firebase App Hosting provides these settings automatically.
      firebaseApp = initializeApp();
    } catch (e) {
      // During development, we fall back to our config object.
      firebaseApp = initializeApp(firebaseConfig);
    }
    return getSdks(firebaseApp);
  }

  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

// We export these hooks so we can easily grab Firebase data in any UI component.
export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
