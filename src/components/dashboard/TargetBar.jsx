export default function TargetBar({ callsToday, target }) {
  const percent = Math.min((callsToday / target) * 100, 100);

  return (
    <div className="p-4 bg-white shadow rounded-2xl">
      <h3 className="mb-2 font-bold">🎯 Target Progress</h3>

      <p className="mb-2">
        {callsToday} / {target} Calls
      </p>

      <div className="w-full h-4 bg-gray-200 rounded">
        <div
          className="h-4 bg-green-500 rounded"
          style={{ width: `${percent}%` }}
        ></div>
      </div>

      <p className="mt-2 text-sm text-gray-600">
        Remaining: {Math.max(target - callsToday, 0)}
      </p>
    </div>
  );
}