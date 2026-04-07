import { useState } from "react";
import { db, auth } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function AddAgent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAddAgent = async () => {
    if (!name || !email || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      // 🔥 1. Create user in Firebase Auth
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // 🔥 2. Save in Firestore
      await addDoc(collection(db, "users"), {
        uid: userCred.user.uid,
        name,
        email,
        role: "agent",
        createdAt: new Date().toISOString(),
      });

      alert("✅ Agent Created");

      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow w-80">
      <h3 className="mb-3 font-bold">Add Agent</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-2 py-1 mb-2 border"
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-2 py-1 mb-2 border"
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-2 py-1 mb-2 border"
      />

      <button
        onClick={handleAddAgent}
        className="w-full py-1 text-white bg-blue-500"
      >
        Create Agent
      </button>
    </div>
  );
}