import Button from "../common/Button";

export default function AgentFilterControls({
  role,
  agents,
  selectedAgent,
  setSelectedAgent,
  selectedLeads,
  onTransfer,
  onAutoDistribute,
  agentWorkload,
  setActiveAgent,
}) {
  if (role !== "admin") return null;

  return (
    <div className="mb-4 space-y-3">

      {/* 🔽 FILTER DROPDOWN */}
      <div className="flex gap-3">
        <select
          value={selectedAgent}
          onChange={(e) => setSelectedAgent(e.target.value)}
          className="px-2 py-1 border rounded"
        >
          <option value="all">All Agents</option>

          {agents.map((a) => (
            <option key={a.id} value={a.email}>
              {a.name} ({agentWorkload?.[a.email] || 0})
            </option>
          ))}
        </select>

        <Button
          onClick={onTransfer}
          className="bg-blue-500"
          disabled={
            selectedAgent === "all" || selectedLeads.length === 0
          }
        >
          Transfer
        </Button>

        <Button
          onClick={onAutoDistribute}
          className="bg-green-500"
          disabled={selectedLeads.length === 0}
        >
          Auto Distribute
        </Button>
      </div>

      {/* 🔥 AGENT BUTTONS (DASHBOARD CLICK) */}
      <div className="flex flex-wrap gap-2">
        {agents.map((a) => (
          <button
            key={a.id}
            onClick={() => {
              console.log("AGENT CLICK:", a);
              setActiveAgent(a);
            }}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-blue-500 hover:text-white"
          >
            {a.name}

            <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-0.5 rounded">
              {agentWorkload?.[a.email] || 0}
            </span>
          </button>
        ))}
      </div>

    </div>
  );
}