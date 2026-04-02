import { isToday, isPast } from "../../utils/dateUtils";

export default function FollowUpAlert({ leads, onClick }) {
  const todayLeads = leads.filter((l) => isToday(l.followUpDate));
  const missedLeads = leads.filter((l) => isPast(l.followUpDate));

  if (todayLeads.length === 0 && missedLeads.length === 0) return null;

  return (
    <div className="p-4 mb-4 border-l-4 border-yellow-400 rounded shadow bg-yellow-50">
      <div className="flex items-center justify-between">
        <div>
          🔔 <strong>{todayLeads.length}</strong> Follow-ups Today  
          {missedLeads.length > 0 && (
            <>
              {" | "}
              ❗ <strong>{missedLeads.length}</strong> Missed
            </>
          )}
        </div>

        <button
          onClick={onClick}
          className="px-3 py-1 text-white bg-blue-500 rounded"
        >
          View
        </button>
      </div>
    </div>
  );
}