import { useState, useEffect } from "react";
import { loginUser } from "../services/authService";


  import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    await loginUser(email, password);
    window.location.href = "/dashboard";
  };


const navigate = useNavigate();
const { role } = useAuth();

useEffect(() => {
  if (role === "admin") {
    navigate("/admin");
  } else if (role === "agent") {
    navigate("/dashboard");
  }
}, [role]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-6 bg-white rounded shadow">
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="block p-2 mb-2 border"
        />

        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          className="block p-2 mb-2 border"
        />

        <button
          onClick={handleLogin}
          className="p-2 text-white bg-green-500"
        >
          Login
        </button>
      </div>
    </div>
  );
}