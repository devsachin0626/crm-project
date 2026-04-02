import { Link } from "react-router-dom";
import { logoutUser } from "../../auth/authService";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {

  const { user, role } = useAuth(); // 🔥 yaha se role aayega

  const handleLogout = async () => {
    await logoutUser();
  };

  return (
    <div className="w-64 h-screen p-4 text-white bg-gray-900">
      <h2 className="mb-6 text-xl font-bold">🚀 CRM</h2>

      <nav className="flex flex-col gap-3">
        <Link to="/dashboard">📊 Dashboard</Link>

        <Link to="/leads">📋 All Leads</Link>
        <Link to="/add-lead">➕ Add Lead</Link>
        <Link to="/followups">🔔 Follow-ups</Link>

        {/* 🔥 ADMIN ONLY */}
        {role === "admin" && (
          <Link to="/admin">⚙️ Admin Panel</Link>
        )}

        <Link to="/agents">👨‍💼 Agents</Link>
        <Link to="/reports">📈 Reports</Link>

        <Link to="/upload">📂 Upload Leads</Link>
        <Link to="/settings">⚙️ Settings</Link>

        <button
          onClick={handleLogout}
          className="mt-4 text-left text-red-400 hover:text-red-600"
        >
          🚪 Logout
        </button>
      </nav>
    </div>
  );
}