export default function AgentCard({ title, value }) {
  return (
    <div className="p-3 text-center bg-gray-100 rounded shadow">
      <p className="text-sm text-gray-600">{title}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  );
}