import useLeads from "../hooks/useLeads";
import useDashboard from "../hooks/useDashboard";
import StatCard from "../components/dashboard/StatCards";
import Leaderboard from "../components/dashboard/Leaderboard";
import TargetBar from "../components/dashboard/TargetBar";

export default function Dashboard() {
  const { leads, userEmail } = useLeads();

  const {
    callsToday,
    followUps,
    interested,
    opened,
    myLeads,
  } = useDashboard(leads, userEmail);

  const TARGET = 100;

  const pipeline = {
  "New Lead": 0,
  "Contacted": 0,
  "Interested": 0,
  "KYC Done": 0,
  "Account Opened": 0,
};

myLeads.forEach((l) => {
  if (pipeline[l.status] !== undefined) {
    pipeline[l.status]++;
  }
});

const last7DaysCalls = myLeads.reduce((total, l) => {
  return (
    total +
    (l.history?.filter((h) => {
      const diff =
        (new Date() - new Date(h.updatedAt)) /
        (1000 * 60 * 60 * 24);
      return diff <= 7;
    }).length || 0)
  );
}, 0);

  // 🔥 SALES DATA
  const totalSales = myLeads.reduce(
    (sum, l) => sum + (l.amount || 0),
    0
  );

  const totalBrokerage = myLeads.reduce(
    (sum, l) => sum + (l.brokerage || 0),
    0
  );

  const activeClients = myLeads.filter(
    (l) => l.status === "Account Opened"
  ).length;

  return (
    <div className="p-6 space-y-6">

      {/* 🔥 TOP CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard title="📞 Calls Today" value={callsToday} />
        <StatCard title="📅 Follow-ups" value={followUps} />
        <StatCard title="🔥 Interested" value={interested} />
        <StatCard title="✅ Active Clients" value={activeClients} />
      </div>

      {/* 🔥 SALES CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard title="💰 Total Sales" value={totalSales} />
        <StatCard title="📊 Brokerage" value={totalBrokerage} />
        <StatCard title="📈 Accounts Opened" value={opened} />
      </div>

      {/* 🔥 TARGET + LEADERBOARD */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <TargetBar callsToday={callsToday} target={TARGET} />
        <Leaderboard leads={leads} />
      </div>

      <div className="p-4 bg-white rounded shadow">
  <h3 className="mb-3 font-bold">📊 Sales Pipeline</h3>

  {Object.entries(pipeline).map(([stage, count]) => (
    <div key={stage} className="mb-2">
      <p>{stage} ({count})</p>
      <div className="w-full h-2 bg-gray-200 rounded">
        <div
          className="h-2 bg-blue-500 rounded"
          style={{ width: `${count * 10}px` }}
        ></div>
      </div>
    </div>
  ))}
</div>

<StatCard title="📅 Last 7 Days Calls" value={last7DaysCalls} />


    </div>
  );
}