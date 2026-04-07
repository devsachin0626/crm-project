import AddAgent from "../components/agents/AddAgent";
import useAgents from "../hooks/useAgents";

export default function Agents() {
  const { agents } = useAgents();

  return (
    <div className="p-6">
      <AddAgent />

      <h2 className="mt-6 mb-2 font-bold">All Agents</h2>

      {agents.map((a) => (
        <div key={a.id} className="p-2 mb-1 border">
          {a.name} - {a.email}
        </div>
      ))}
    </div>
  );
}