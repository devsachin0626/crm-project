import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  where,
  writeBatch,
} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function useLeads() {
  const [leads, setLeads] = useState([]);
  const { user, role } = useAuth();

  // 🔥 FETCH LEADS
  useEffect(() => {
    if (!user || !role) return;

    let q;

    if (role === "admin") {
      q = collection(db, "customers");
    } else {
      q = query(
        collection(db, "customers"),
        where("assignedTo", "==", user.email)
      );
    }

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLeads(data);
    });

    return () => unsub();
  }, [user, role]);

  // 🔥 ADD LEAD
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

  // 🔥 UPDATE LEAD
  const updateLead = async (id, updatedData) => {
    await updateDoc(doc(db, "customers", id), updatedData);
  };

  // 🔥 DELETE LEAD
  const deleteLead = async (id) => {
    if (role !== "admin") {
      alert("Only admin can delete");
      return;
    }
    await deleteDoc(doc(db, "customers", id));
  };

  // 🔥 MANUAL TRANSFER
  const transferLeads = async (leadIds, agentEmail) => {
    if (role !== "admin") return alert("Only admin allowed");

    if (!leadIds.length) return alert("Select leads first");
    if (!agentEmail) return alert("Select agent first");

    const batch = writeBatch(db);

    leadIds.forEach((id) => {
      const ref = doc(db, "customers", id);

      batch.update(ref, {
        assignedTo: agentEmail,
        status: "New Lead",
        updatedAt: new Date().toISOString(),
      });
    });

    await batch.commit();
    alert("Leads transferred successfully ✅");
  };

  // 🔥 AUTO DISTRIBUTE
  const autoDistributeLeads = async (leadIds, agents) => {
    if (role !== "admin") return;

    if (!leadIds.length) return alert("Select leads first");
    if (!agents.length) return alert("No agents found");

    const batch = writeBatch(db);

    leadIds.forEach((id, index) => {
      const agent = agents[index % agents.length];

      const ref = doc(db, "customers", id);

      batch.update(ref, {
        assignedTo: agent.email,
        status: "New Lead",
        updatedAt: new Date().toISOString(),
      });
    });

    await batch.commit();
    alert("Auto distributed successfully 🚀");
  };

  return {
    leads,
    addLead,
    updateLead,
    deleteLead,
    transferLeads,
    autoDistributeLeads,
    userEmail: user?.email,
    role,
  };
}