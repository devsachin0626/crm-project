import { logoutUser } from "../auth/authService";

const handleLogout = async () => {
  await logoutUser();
};

export default function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 text-white rounded ${className}`}
    >
      {children}
    </button>
  );
}