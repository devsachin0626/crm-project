import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";

export default function useAgents() {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "agents"),
      where("role", "==", "agent")
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAgents(data);
    });

    return () => unsub();
  }, []);

  return { agents };
}