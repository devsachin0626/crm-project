import { useState, useEffect } from "react";
import useLeads from "../hooks/useLeads";
import LeadTable from "../components/leads/LeadTable";
import { STATUS_OPTIONS } from "../constants/status";
import useAgents from "../hooks/useAgents";
import Button from "../components/common/Button";

export default function Leads() {
  const {
    leads,
    deleteLead,
    updateLead,
    transferLeads,
    autoDistributeLeads,
    userEmail,
    role,
  } = useLeads();

  const { agents } = useAgents();

  console.log("role:", role);

  const [filter, setFilter] = useState("New Lead");
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedLeads, setSelectedLeads] = useState([]);

  // 🔥 NEW (agent filter add किया)
  const [selectedAgent, setSelectedAgent] = useState("all");

  // 🔥 visible leads (role based)
  const visibleLeads =
    role === "admin"
      ? leads
      : leads.filter((l) => l.assignedTo === userEmail);

  // 🔥 NEW: agent filter logic (ADMIN only)
  const agentFilteredLeads =
    role === "admin" && selectedAgent !== "all"
      ? visibleLeads.filter((l) => l.assignedTo === selectedAgent)
      : visibleLeads;

  // 🔥 status filter
  const filteredLeads = agentFilteredLeads.filter((l) => {
    if (filter === "New Lead") {
      return !l.status || l.status === "New Lead";
    }
    return l.status === filter;
  });

  const displayLeads =
    filter === "New Lead"
      ? filteredLeads.slice(0, 10)
      : filteredLeads;

  // 🔥 reset active lead
  useEffect(() => {
    setActiveIndex(0);
  }, [filter, selectedAgent]); // ✅ agent change pe bhi reset

  // 🔥 update + auto next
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

    setActiveIndex((prev) =>
      prev + 1 < displayLeads.length ? prev + 1 : prev
    );
  };

  // 🔥 select toggle
  const toggleSelect = (id) => {
    setSelectedLeads((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  // 🔥 transfer
  const handleTransfer = async () => {
    if (!selectedAgent || selectedAgent === "all") return;

    await transferLeads(selectedLeads, selectedAgent);
    setSelectedLeads([]);
  };

  // 🔥 auto distribute
  const handleAutoDistribute = async () => {
    await autoDistributeLeads(selectedLeads, agents);
    setSelectedLeads([]);
  };

  // 🔥 agent map (name show करने के लिए)
  const agentMap = {};
  agents.forEach((a) => {
    agentMap[a.email] = a.name || a.email;
  });

  return (
    <div className="p-6">
      <h2 className="mb-4 text-xl font-bold">
        {role === "admin" ? "📊 All Leads" : "📞 My Leads"}
      </h2>

      {/* 🔥 ADMIN CONTROLS */}
      {role === "admin" && (
        <div className="flex flex-wrap items-center gap-3 mb-4">
          
          {/* 🔥 NEW: Agent Filter */}
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="px-2 py-1 border rounded"
          >
            <option value="all">All Agents</option>

            {agents.map((agent) => (
              <option key={agent.id} value={agent.email}>
                {agent.name || agent.email}
              </option>
            ))}
          </select>

          <Button
            onClick={handleTransfer}
            className="bg-blue-500"
            disabled={
              selectedAgent === "all" || selectedLeads.length === 0
            }
          >
            Transfer
          </Button>

          <Button
            onClick={handleAutoDistribute}
            className="bg-green-500"
            disabled={selectedLeads.length === 0}
          >
            Auto Distribute
          </Button>
        </div>
      )}

      {/* 🔥 STATUS FILTER */}
      <div className="flex flex-wrap gap-2 mb-4">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1 rounded ${
              filter === status
                ? "bg-blue-500 text-white"
                : "bg-gray-300"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* 🔥 ACTIVE LEAD */}
      {displayLeads[activeIndex] && (
        <div className="p-3 mb-4 bg-green-100 rounded">
          👉 Calling: {displayLeads[activeIndex].phone}
        </div>
      )}

      {/* 🔥 TABLE */}
      <LeadTable
        leads={displayLeads}
        onDelete={role === "admin" ? deleteLead : null}
        onUpdate={handleUpdate}
        activeIndex={activeIndex}
        toggleSelect={toggleSelect}
        selectedLeads={selectedLeads}
        agentMap={agentMap}
      />
    </div>
  );
}