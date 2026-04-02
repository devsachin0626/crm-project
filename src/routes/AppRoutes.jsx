import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Leads from "../pages/Leads";
import AdminPanel from "../pages/AdminPanel";
import AddLead from "../pages/AddLead";
import FollowUps from "../pages/FollowUps";
import Agents from "../pages/Agents";
import Reports from "../pages/Reports";
import UploadLeads from "../pages/UploadLeads";
import Settings from "../pages/Settings";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 🔥 ALL INSIDE ONE LAYOUT */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["admin", "agent"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/add-lead" element={<AddLead />} />
          <Route path="/followups" element={<FollowUps />} />

          {/* 🔥 ADMIN PANEL (ONLY HERE) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          <Route path="/agents" element={<Agents />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/upload" element={<UploadLeads />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}