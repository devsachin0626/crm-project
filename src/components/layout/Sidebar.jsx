import { NavLink } from "react-router-dom";
import { logoutUser } from "../../auth/authService";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const { user, role } = useAuth();

  const handleLogout = async () => {
    await logoutUser();
  };

  // ✅ menu ko array me convert kiya (scalable)
  const menuItems = [
    { name: "📊 Dashboard", path: "/dashboard" },
    { name: "📋 All Leads", path: "/leads" },
    { name: "➕ Add Lead", path: "/add-lead" },
    { name: "🔔 Follow-ups", path: "/followups" },
    { name: "👨‍💼 Agents", path: "/agents" },
    { name: "📈 Reports", path: "/reports" },
    { name: "📂 Upload Leads", path: "/upload" },
    { name: "⚙️ Settings", path: "/settings" },
  ];

  return (
    <div className="w-64 h-screen p-4 text-white bg-gray-900">
      <h2 className="mb-6 text-xl font-bold">🚀 CRM</h2>

      <nav className="flex flex-col gap-3">

        {/* ✅ dynamic menu */}
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-2 py-1 rounded transition ${
                isActive
                  ? "bg-gray-700 text-white font-semibold"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

        {/* 🔥 ADMIN ONLY (same logic, just NavLink) */}
        {role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `px-2 py-1 rounded ${
                isActive
                  ? "bg-gray-700 text-white font-semibold"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`
            }
          >
            ⚙️ Admin Panel
          </NavLink>
        )}

        {/* ✅ logout separate */}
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