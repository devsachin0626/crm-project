import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, "agents"),
        where("email", "==", user.email)
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        setRole(snapshot.docs[0].data().role);
      }

      setLoading(false);
    };

    fetchRole();
  }, [user]);

  // 🔥 loading
  if (loading) return <div>Loading...</div>;

  // 🔥 NOT LOGIN
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔥 ROLE NOT MATCH
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}