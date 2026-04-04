import Button from "../common/Button";

export default function AgentFilterControls({
  role,
  agents,
  selectedAgent,
  setSelectedAgent,
  selectedLeads,
  onTransfer,
  onAutoDistribute,
}) {
  if (role !== "admin") return null;

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      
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
  );
}