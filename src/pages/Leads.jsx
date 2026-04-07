import { useState, useEffect } from "react";
import useLeads from "../hooks/useLeads";
import useAgents from "../hooks/useAgents";

import LeadTable from "../components/leads/LeadTable";
import AgentFilterControls from "../components/leads/AgentFilterControls";
import StatusFilter from "../components/leads/StatusFilter";
import ActiveLeadCard from "../components/leads/ActiveLeadCard";

import { STATUS_OPTIONS } from "../constants/status";
import AgentStatsPopup from "../components/leads/AgentStatsPopup";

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

  const [filter, setFilter] = useState("New Lead");
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState("all");
  const [activeAgent, setActiveAgent] = useState(null);

  // 🔥 visible leads
  const visibleLeads =
    role === "admin"
      ? leads
      : leads.filter((l) => l.assignedTo === userEmail);

  // 🔥 agent filter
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

  useEffect(() => {
    setActiveIndex(0);
  }, [filter, selectedAgent]);

  // 🔥 update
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

  // 🔥 select
 const toggleSelect = (id) => {
  console.log("CLICKED:", id);

  setSelectedLeads((prev) => {
    const updated = prev.includes(id)
      ? prev.filter((x) => x !== id)
      : [...prev, id];

    console.log("UPDATED:", updated);
    return updated;
  });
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

  // 🔥 agent map
  const agentMap = {};
  agents.forEach((a) => {
    agentMap[a.email] = a.name || a.email;
  });

  const agentWorkload = {};

agents.forEach((a) => {
  agentWorkload[a.email] = 0;
});

// count assigned leads
leads.forEach((l) => {
  if (l.assignedTo) {
    agentWorkload[l.assignedTo] =
      (agentWorkload[l.assignedTo] || 0) + 1;
  } else {
    agentWorkload["unassigned"] =
      (agentWorkload["unassigned"] || 0) + 1;
  }
});

  return (
    <div className="p-6">
      {activeAgent && (
  <div style={{ background: "yellow", padding: 10 }}>
    🔥 DASHBOARD ACTIVE: {activeAgent.name}
  </div>
)}
      <h2 className="mb-4 text-xl font-bold">
        {role === "admin" ? "📊 All Leads" : "📞 My Leads"}
      </h2>

      <AgentStatsPopup
  activeAgent={activeAgent}
  setActiveAgent={setActiveAgent}
  leads={leads}
/>

      <AgentFilterControls
        role={role}
        agents={agents}
        selectedAgent={selectedAgent}
        setSelectedAgent={setSelectedAgent}
        selectedLeads={selectedLeads}
        onTransfer={handleTransfer}
        onAutoDistribute={handleAutoDistribute}
        agentWorkload={agentWorkload}
  setActiveAgent={setActiveAgent}
      />



      <StatusFilter
        STATUS_OPTIONS={STATUS_OPTIONS}
        filter={filter}
        setFilter={setFilter}
      />

      <ActiveLeadCard lead={displayLeads[activeIndex]} />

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