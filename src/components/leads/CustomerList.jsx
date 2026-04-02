import { useState } from "react";
import useLeads from "../../hooks/useLeads";
import LeadTable from "./LeadTable";
import FollowUpAlert from "./FollowUpAlert";

const getToday = () => new Date().toISOString().slice(0, 10);

export default function CustomerList() {
  const { leads, updateLead, deleteLead } = useLeads();
  const [filter, setFilter] = useState("All");

  const today = getToday();

  const filteredLeads =
    filter === "All"
      ? leads
      : filter === "FollowUpToday"
      ? leads.filter((l) => l.followUpDate === today)
      : leads.filter((l) => l.status === filter);

  return (
    <div>
      <FollowUpAlert
        leads={leads}
        onClick={() => setFilter("FollowUpToday")}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Interested</option>
        <option>Not Interested</option>
        <option>NPC</option>
        <option value="FollowUpToday">Follow-up Today</option>
      </select>

      <LeadTable
        leads={filteredLeads}
        onDelete={deleteLead}
        onUpdate={updateLead}
      />
    </div>
  );
}