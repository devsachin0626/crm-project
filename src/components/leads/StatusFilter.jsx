export default function StatusFilter({
  STATUS_OPTIONS,
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {STATUS_OPTIONS.map((status) => (
        <button
          key={status}
          onClick={() => setFilter(status)}
          className={`px-3 py-1 rounded ${
            filter === status
              ? "bg-blue-500 text-white"
              : "bg-gray-300"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}