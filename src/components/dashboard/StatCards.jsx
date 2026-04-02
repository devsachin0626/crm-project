export default function StatCard({ title, value }) {
  return (
    <div className="p-4 transition bg-white shadow rounded-2xl hover:shadow-lg">
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}