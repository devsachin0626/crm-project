import useLeads from "../../hooks/useLeads";

export default function AnalyticsCards() {
  const { leads } = useLeads();

  const total = leads.length;
  const interested = leads.filter(l => l.status === "Interested").length;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-4 border">Total Leads: {total}</div>
      <div className="p-4 border">Interested: {interested}</div>
      <div className="p-4 border">Sales: 0</div>
    </div>
  );
}