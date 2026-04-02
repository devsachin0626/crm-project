export default function Leaderboard({ leads }) {
  const today = new Date().toISOString().slice(0, 10);
  const data = {};

  leads.forEach((l) => {
    l.history?.forEach((h) => {
      if (h.updatedAt.slice(0, 10) === today) {
        const agent = h.updatedBy;
        data[agent] = (data[agent] || 0) + 1;
      }
    });
  });

  const sorted = Object.entries(data).sort(
    (a, b) => b[1] - a[1]
  );

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="p-4 bg-white shadow rounded-2xl">
      <h3 className="mb-3 font-bold">🏆 Top Agents</h3>

      {sorted.slice(0, 3).map(([agent, calls], i) => (
        <div key={agent} className="flex justify-between mb-2">
          <span>
            {medals[i]} {agent}
          </span>
          <span>{calls} calls</span>
        </div>
      ))}
    </div>
  );
}