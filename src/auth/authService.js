import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth, db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";


// SIGNUP
export const signupUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// LOGIN
export const loginUser = async (email, password) => {
  const userCred = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  const q = query(
    collection(db, "users"),
    where("uid", "==", userCred.user.uid)
  );

  const snap = await getDocs(q);

  const userData = snap.docs[0]?.data(); // 🔥 safe access

  return userData;
};

// LOGOUT
export const logoutUser = () => {
  return signOut(auth);
};