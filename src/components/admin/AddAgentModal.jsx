import { useState } from "react";

export default function AddAgentModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = () => {
    let agents = JSON.parse(localStorage.getItem("agents")) || [];

    agents.push({
      ...form,
      role: "agent",
      createdAt: new Date(),
      target: 50,
    });

    localStorage.setItem("agents", JSON.stringify(agents));

    alert("Agent Created ✅");
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="p-4 bg-white rounded w-96">
        <h2 className="mb-3 text-lg font-bold">Add Agent</h2>

        <input
          placeholder="Name"
          className="w-full p-2 mb-2 border"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full p-2 mb-2 border"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Password"
          className="w-full p-2 mb-2 border"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="w-full p-2 text-white bg-blue-500"
        >
          Create
        </button>
      </div>
    </div>
  );
}