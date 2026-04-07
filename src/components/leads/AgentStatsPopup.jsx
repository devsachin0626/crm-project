import AgentCard from "./AgentCard";

export default function AgentStatsPopup({
  activeAgent,
  setActiveAgent,
  leads,
}) {
  if (!activeAgent) return null;

  const today = new Date().toISOString().slice(0, 10);

  const myLeads = leads.filter(
    (l) => l.assignedTo === activeAgent.email
  );

  const callsToday = myLeads.reduce((count, l) => {
    return (
      count +
      (l.history?.filter(
        (h) =>
          h.updatedBy === activeAgent.email &&
          h.updatedAt.slice(0, 10) === today
      ).length || 0)
    );
  }, 0);

  const converted = myLeads.filter(
    (l) => l.status === "Converted"
  ).length;

  const conversionRate =
    myLeads.length > 0
      ? ((converted / myLeads.length) * 100).toFixed(1)
      : 0;

  return (
  <div className="p-4 mb-4 bg-white border rounded shadow">
    <div className="flex items-center justify-between mb-3">
      <h2 className="font-bold">
        {activeAgent.name} Dashboard
      </h2>

      <button
        onClick={() => setActiveAgent(null)}
        className="text-red-500"
      >
        ✖
      </button>
    </div>

    <div className="grid grid-cols-2 gap-3">
      <div className="p-2 text-center bg-gray-100 rounded">
        Total: {myLeads.length}
      </div>
      <div className="p-2 text-center bg-gray-100 rounded">
        Calls: {callsToday}
      </div>
      <div className="p-2 text-center bg-gray-100 rounded">
        Converted: {converted}
      </div>
      <div className="p-2 text-center bg-gray-100 rounded">
        {conversionRate}%
      </div>
    </div>
  </div>
);
}