import { useEffect, useState } from "react";

export default function AgentTable() {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("agents")) || [];
    setAgents(data);
  }, []);

  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Target</th>
        </tr>
      </thead>

      <tbody>
        {agents.map((a, i) => (
          <tr key={i}>
            <td>{a.name}</td>
            <td>{a.email}</td>
            <td>{a.target}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}