import { useState } from "react";
import { STATUS_OPTIONS } from "../../constants/status";

export default function EditLeadModal({ lead, onClose, onSave }) {
  const [status, setStatus] = useState(lead.status || "New Lead");
  const [notes, setNotes] = useState("");
  const [followUpDate, setFollowUpDate] = useState(
    lead.followUpDate || ""
  );

  const handleSave = () => {
    if (!followUpDate) {
      alert("Follow-up date required ❌");
      return;
    }

    onSave({ status, notes, followUpDate });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="p-5 bg-white shadow-lg rounded-2xl w-80">
        <h2 className="mb-3 text-lg font-bold">Update Lead</h2>

        {/* STATUS */}
        <select
          className="w-full p-2 mb-2 border"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        {/* NOTES */}
        <textarea
          placeholder="Call Notes..."
          className="w-full p-2 mb-2 border"
          onChange={(e) => setNotes(e.target.value)}
        />

        {/* FOLLOW UP */}
        <input
          type="date"
          className="w-full p-2 mb-3 border"
          value={followUpDate}
          onChange={(e) => setFollowUpDate(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="flex justify-between">
          <button
            onClick={handleSave}
            className="px-3 py-1 text-white bg-green-500 rounded"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="px-3 py-1 text-white bg-gray-500 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}