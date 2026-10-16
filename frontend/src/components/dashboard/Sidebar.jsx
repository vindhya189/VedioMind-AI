import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Video,
  Brain,
  History,
  Settings,
  User,
  LogOut,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Analyze",
    icon: Brain,
    path: "/analyze",
  },
  {
    name: "Videos",
    icon: Video,
    path: "/videos",
  },
  {
    name: "History",
    icon: History,
    path: "/history",
  },
  {
    name: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-72 min-h-screen bg-slate-950 border-r border-slate-800 flex flex-col justify-between">

      {/* Logo */}
      <div>

        <div className="p-8">
          <h1 className="text-3xl font-bold text-indigo-400">
            VideoMind AI
          </h1>

          <p className="text-slate-400 mt-2">
            AI Workspace
          </p>
        </div>

        {/* Navigation */}
        <nav className="px-4">

          {menus.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`group flex items-center gap-4 w-full px-5 py-4 rounded-xl mb-2 transition-all duration-300
                ${
                  active
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-indigo-600 hover:text-white"
                }`}
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.name}
                </span>
              </button>
            );
          })}

        </nav>

      </div>

      {/* Logout */}
      <div className="p-5 border-t border-slate-800">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-red-400 hover:text-red-500 transition"
        >
          <LogOut size={22} />

          <span className="font-medium">
            Logout
          </span>
        </button>

      </div>

    </aside>
  );
}