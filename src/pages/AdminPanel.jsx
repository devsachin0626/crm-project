import { useState } from "react";
import AgentTable from "../components/admin/AgentTable";
import AddAgentModal from "../components/admin/AddAgentModal";
import TargetModal from "../components/admin/TargetModal";
import UploadLeads from "../components/admin/UploadLeads";
import AnalyticsCards from "../components/admin/AnalyticsCards";

export default function AdminPanel() {
  const [showAdd, setShowAdd] = useState(false);
  const [showTarget, setShowTarget] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">⚙️ Admin Panel</h2>

      {/* 🔥 Analytics */}
      <AnalyticsCards />

      {/* 🔥 Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 text-white bg-blue-500 rounded"
        >
          + Add Agent
        </button>

        <button
          onClick={() => setShowTarget(true)}
          className="px-4 py-2 text-white bg-green-500 rounded"
        >
          🎯 Set Target
        </button>
      </div>

      {/* 🔥 Agent Table */}
      <AgentTable />

      {/* 🔥 Upload Leads */}
      <UploadLeads />

      {/* 🔥 Modals */}
      {showAdd && <AddAgentModal onClose={() => setShowAdd(false)} />}
      {showTarget && <TargetModal onClose={() => setShowTarget(false)} />}
    </div>
  );
}