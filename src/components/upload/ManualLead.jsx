import { useState } from "react";


export function ManualLead({ onAdd }) {
  const [form, setForm] = useState({ name: "", phone: "" });

  return (
    <div className="mt-4">
      <input
        placeholder="Name"
        className="p-1 mr-2 border"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Phone"
        className="p-1 mr-2 border"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <button
        onClick={() => onAdd([form])}
        className="px-2 py-1 text-white bg-green-500"
      >
        Add
      </button>
    </div>
  );
}