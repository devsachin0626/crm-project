import { getAuth } from "firebase/auth";

export default function UserAvatar() {
  const auth = getAuth();
  const user = auth.currentUser;

  const name = user?.email?.split("@")[0] || "User";

  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-3">
      {/* 🔥 Avatar Circle */}
      <div className="flex items-center justify-center w-10 h-10 text-white bg-blue-500 rounded-full">
        {initial}
      </div>

      {/* 🔥 Name + Online */}
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-xs text-green-500">● Online</p>
      </div>
    </div>
  );
}