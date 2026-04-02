import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";


export default function useLeads() {
  const [leads, setLeads] = useState([]);

  const user = auth.currentUser;



  useEffect(() => {
    const unsub = onSnapshot(collection(db, "customers"), (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLeads(data);
    });

    return () => unsub();
  }, []);

 // 🔥 Add Lead (Agent)
  const addLead = async (leadData) => {
    await addDoc(collection(db, "customers"), {
      ...leadData,
      assignedTo: user?.email,
      createdAt: new Date().toISOString(),
      history: [
        {
          ...leadData,
          updatedBy: user?.email,
          updatedAt: new Date().toISOString(),
        },
      ],
    });
  };

  // 🔥 Update Lead
  const updateLead = async (id, updatedData, oldHistory = []) => {
    await updateDoc(doc(db, "customers", id), {
      ...updatedData,
      history: [
        ...oldHistory,
        {
          ...updatedData,
          updatedBy: user?.email,
          updatedAt: new Date().toISOString(),
        },
      ],
    });
  };

  // 🔥 Delete
  const deleteLead = async (id) => {
    await deleteDoc(doc(db, "customers", id));
  };

  return {
    leads,
    addLead,
    updateLead,
    deleteLead,
    userEmail: user?.email,
  };
}