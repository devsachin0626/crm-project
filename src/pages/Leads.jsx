import { useState, useEffect } from "react";
import useLeads from "../hooks/useLeads";
import LeadTable from "../components/leads/LeadTable";
import { STATUS_OPTIONS } from "../constants/status";

export default function Leads() {
  const { leads, deleteLead, updateLead, userEmail } = useLeads();

  const [filter, setFilter] = useState("New Lead");
  const [activeIndex, setActiveIndex] = useState(0);

  const myLeads = leads.filter((l) => l.assignedTo === userEmail);

  const filteredLeads = myLeads.filter((l) => {
    if (filter === "New Lead") {
      return !l.status || l.status === "New Lead";
    }
    return l.status === filter;
  });

  const displayLeads =
    filter === "New Lead"
      ? filteredLeads.slice(0, 10)
      : filteredLeads;

  // 🔥 RESET INDEX WHEN FILTER CHANGE
  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  // 🔥 UPDATE + AUTO NEXT
  const handleUpdate = async (lead, data) => {
    const today = new Date().toISOString().slice(0, 10);

    const alreadyCalled = lead.history?.some(
      (h) =>
        h.updatedBy === userEmail &&
        h.updatedAt.slice(0, 10) === today
    );

    const newHistory = [
      ...(lead.history || []),
      {
        ...data,
        updatedBy: userEmail,
        updatedAt: new Date().toISOString(),
        counted: alreadyCalled ? false : true,
      },
    ];

    await updateLead(lead.id, {
      ...data,
      history: newHistory,
    });

    // 🔥 AUTO NEXT
    setActiveIndex((prev) =>
      prev + 1 < displayLeads.length ? prev + 1 : prev
    );
  };

  return (
    <div className="p-6">
      <h2 className="mb-4 text-xl font-bold">📞 My Leads</h2>

      {/* FILTER */}
      <div className="flex flex-wrap gap-2 mb-4">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className="px-3 py-1 bg-gray-300 rounded"
          >
            {status}
          </button>
        ))}
      </div>

      {/* 🔥 ACTIVE LEAD INFO */}
      {displayLeads[activeIndex] && (
        <div className="p-3 mb-4 bg-green-100 rounded">
          👉 Calling: {displayLeads[activeIndex].phone}
        </div>
      )}

      <LeadTable
        leads={displayLeads}
        onDelete={deleteLead}
        onUpdate={handleUpdate}
        activeIndex={activeIndex}
      />
    </div>
  );
}