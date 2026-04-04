import { useState } from "react";
import EditLeadModal from "./EditLeadModal";
import { isPast } from "../../utils/dateUtils";

export default function LeadRow({
  lead,
  onDelete,
  onUpdate,
  isActive,
  agentMap,
  selectedLeads,
  setSelectedLeads,
}) {
  const [open, setOpen] = useState(false);

  // 🎨 ROW COLOR LOGIC
  let rowClass = "";

  if (isActive) {
    rowClass = "bg-yellow-200";
  } else if (lead.status === "Interested") {
    rowClass = "bg-green-100";
  } else if (isPast(lead.followUpDate)) {
    rowClass = "bg-red-100";
  }

  return (
    <>
      <tr className={rowClass}>
        <td>
  <input
    type="checkbox"
    checked={selectedLeads.includes(lead.id)}
    onChange={() => {
      setSelectedLeads((prev) =>
        prev.includes(lead.id)
          ? prev.filter((id) => id !== lead.id)
          : [...prev, lead.id]
      );
    }}
  />
</td>
        <td>{lead.name}</td>
        <td>{lead.phone}</td>

        <td>
          {lead.status}
          {lead.status === "Interested" && (
            <span className="px-2 py-1 ml-2 text-xs text-white bg-green-500 rounded">
              HOT 🔥
            </span>
          )}
        </td>

        <td>{lead.followUpDate || "-"}</td>

        <td>
          {lead.history?.length > 0
            ? lead.history[lead.history.length - 1].notes
            : "-"}
        </td>

        <td className="flex gap-2">
          {/* 🔥 EDIT BUTTON (MODAL OPEN) */}
          <button
            onClick={() => setOpen(true)}
            className="px-2 py-1 text-white bg-blue-500"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(lead.id)}
            className="px-2 py-1 text-white bg-red-500"
          >
            Delete
          </button>
        </td>

        <td>
  {agentMap[lead.assignedTo] || "Unassigned"}
</td>




      </tr>



      {/* 🔥 MODAL */}
      {open && (
        <EditLeadModal
          lead={lead}
          onClose={() => setOpen(false)}
          onSave={(data) => onUpdate(lead, data)} // 🔥 important
        />
      )}
    </>
  );
}