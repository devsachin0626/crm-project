export default function TargetProgress({ calls, target }) {
  const percent = Math.min((calls / target) * 100, 100);

  return (
    <div className="p-4 mb-4 bg-white rounded shadow">
      <p>{calls} / {target} Calls</p>

      <div className="w-full h-4 bg-gray-200 rounded">
        <div
          className="h-4 bg-green-500 rounded"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}