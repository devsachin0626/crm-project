import { useState } from "react";
import { db } from "../firebase";
import {
  collection,
  writeBatch,
  doc,
  getDocs,
} from "firebase/firestore";

export default function useUploadLeads() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const uploadLeads = async (data, mapping, agent) => {
    setLoading(true);

    // 🔥 existing numbers fetch (duplicate check)
    const snap = await getDocs(collection(db, "customers"));
    const existingNumbers = snap.docs.map((d) => d.data().phone);

    const batch = writeBatch(db);

    let success = 0;
    let skipped = 0;

    for (let i = 0; i < data.length; i++) {
      const row = data[i];

      const phone = (row[mapping.phone] || "").toString().trim();

      // ❌ invalid
      if (!/^[0-9]{10}$/.test(phone)) {
        skipped++;
        continue;
      }

      // ❌ duplicate
      if (existingNumbers.includes(phone)) {
        skipped++;
        continue;
      }

      const ref = doc(collection(db, "customers"));

      batch.set(ref, {
        name: row[mapping.name] || "",
        phone,
        email: row[mapping.email] || "",
        status: "New Lead",
        assignedTo: agent || null,
        createdAt: new Date().toISOString(),
      });

      success++;

      setProgress(Math.round(((i + 1) / data.length) * 100));
    }

    await batch.commit();

    setLoading(false);

    return { success, skipped };
  };

  return { uploadLeads, progress, loading };
}