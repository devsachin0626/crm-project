import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmCqDgXIa3VIQIwTVClV5D_VolKLEVAGk",
  authDomain: "crm-app-91c3b.firebaseapp.com",
  projectId: "crm-app-91c3b",
  storageBucket: "crm-app-91c3b.firebasestorage.app",
  messagingSenderId: "467013568074",
  appId: "1:467013568074:web:40d00c5e0f4ec5faa2c8b3",
};

const app = initializeApp(firebaseConfig);

export default app;
export const auth = getAuth(app);
export const db = getFirestore(app);