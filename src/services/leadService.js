import { db } from "../firebase";
import { collection, addDoc, deleteDoc, doc } from "firebase/firestore";

export const addLead = (data) => {
  return addDoc(collection(db, "customers"), data);
};

export const deleteLead = (id) => {
  return deleteDoc(doc(db, "customers", id));
};