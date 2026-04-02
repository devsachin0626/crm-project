import { useAuth } from "../../context/AuthContext";
import UserAvatar from "../common/UserAvatar";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <div className="flex justify-between p-4 bg-white shadow">
      <h2>Dashboard</h2>
      <p>{user?.email}</p>
       <UserAvatar />
    </div>
  );
}