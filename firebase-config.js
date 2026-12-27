import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";

const env = import.meta.env;
const clean = value => (typeof value === "string" ? value.trim() : "");

const requiredConfig = [
  clean(env.VITE_FIREBASE_API_KEY),
  clean(env.VITE_FIREBASE_AUTH_DOMAIN),
  clean(env.VITE_FIREBASE_PROJECT_ID),
  clean(env.VITE_FIREBASE_APP_ID)
];

export const firebaseConfigured = requiredConfig.every(value => value.length > 0);

const firebaseConfig = {
  apiKey: clean(env.VITE_FIREBASE_API_KEY),
  authDomain: clean(env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: clean(env.VITE_FIREBASE_PROJECT_ID),
  appId: clean(env.VITE_FIREBASE_APP_ID),
  ...(clean(env.VITE_FIREBASE_STORAGE_BUCKET) ? { storageBucket: clean(env.VITE_FIREBASE_STORAGE_BUCKET) } : {}),
  ...(clean(env.VITE_FIREBASE_MESSAGING_SENDER_ID) ? { messagingSenderId: clean(env.VITE_FIREBASE_MESSAGING_SENDER_ID) } : {})
};

let firebaseApp = null;
let authInstance = null;
let initError = null;

if (firebaseConfigured) {
  try {
    firebaseApp = initializeApp(firebaseConfig);
    authInstance = getAuth(firebaseApp);
  } catch (error) {
    initError = error;
  }
}

export const auth = authInstance;
export const firebaseInitError = initError;
