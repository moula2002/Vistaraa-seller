import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBx29cqqA9QsVEE-dkY7hfsLcK5wNyz368",
  authDomain: "vistaraa-application.firebaseapp.com",
  projectId: "vistaraa-application",
  storageBucket: "vistaraa-application.firebasestorage.app",
  messagingSenderId: "522139543180",
  appId: "1:522139543180:web:19c09e16f6cc030d07bda9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
