export default function TargetModal({ onClose }) {
  const handleSet = () => {
    let agents = JSON.parse(localStorage.getItem("agents")) || [];

    agents = agents.map((a) => ({
      ...a,
      target: 100,
    }));

    localStorage.setItem("agents", JSON.stringify(agents));

    alert("Target Updated ✅");
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="p-4 bg-white rounded">
        <h2 className="mb-3 font-bold">Set Target</h2>

        <button
          onClick={handleSet}
          className="px-4 py-2 text-white bg-green-500"
        >
          Apply 100 Target
        </button>
      </div>
    </div>
  );
}