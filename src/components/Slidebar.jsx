import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  MessageCircle,
  Search,
  LogOut,
} from "lucide-react";

// Main menu links: the text, the icon and the page it opens
const menuLinks = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Tasks", icon: ClipboardList, path: "/tasks" },
  { name: "Schedule", icon: Calendar, path: "/schedule" },
  { name: "Chat", icon: MessageCircle, path: "/chat" },
];

function Slidebar() {
  return (
    <aside className="w-72 shrink-0 h-screen sticky top-0 flex flex-col bg-white border-r border-slate-200 p-4">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 mb-6">
        <span className="w-8 h-8 flex items-center justify-center bg-darkblue text-sapling font-bold rounded-lg">
          D
        </span>
        <span className="text-lg font-semibold text-darkblue">DevCollab</span>
      </div>

      {/* Search box */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-darkblue"
        />
      </div>

      {/* Main menu */}
      <nav className="space-y-1">
        {menuLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            // The page you are on gets the dark blue background
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-3 px-4 py-2.5 text-base font-medium rounded-lg bg-darkblue text-sapling"
                : "flex items-center gap-3 px-4 py-2.5 text-base font-medium rounded-lg text-slate-600 hover:bg-slate-100"
            }
          >
            <link.icon size={20} />
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* Log out, pushed to the bottom with mt-auto */}
      <NavLink
        to="/"
        className="mt-auto flex items-center gap-3 px-4 py-2.5 text-base font-medium text-slate-600 rounded-lg hover:bg-slate-100"
      >
        <LogOut size={20} />
        Log out
      </NavLink>
    </aside>
  );
}

export default Slidebar;
