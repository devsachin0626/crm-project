import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};