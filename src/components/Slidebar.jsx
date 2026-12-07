import { NavLink, useNavigate } from "react-router-dom";
import {
  House,
  Briefcase,
  ClipboardList,
  Calendar,
  MessageCircle,
  LogOut,
  X,
} from "lucide-react";

// Main menu links: the text, the icon and the page it opens
const menuLinks = [
  { name: "Home", icon: House, path: "/home" },
  { name: "Workspace", icon: Briefcase, path: "/workspace" },
  { name: "Tasks", icon: ClipboardList, path: "/tasks" },
  { name: "Schedule", icon: Calendar, path: "/schedule" },
  { name: "Chat", icon: MessageCircle, path: "/chat" },
];

// The white menu on the left.
// "open" and "onClose" are only used on phones, where the menu slides in and out.
function Slidebar({ open, onClose }) {
  const navigate = useNavigate();

  // Log out: ask the backend to delete the token cookie, then go to the login page
  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    navigate("/");
  }

  return (
    <aside
      className={
        // Phones: fixed on top of the page, slides in when open.
        // Bigger screens (md:): always visible, stays in place when you scroll.
        "fixed inset-y-0 left-0 z-30 w-72 h-screen flex flex-col px-4 pb-4 bg-white border-r border-slate-200 transition-transform " +
        "md:sticky md:top-0 md:translate-x-0 " +
        (open ? "translate-x-0" : "-translate-x-full")
      }
    >
      {/* Logo + close button (close button only on phones).
          h-18 = same height as the header, so the menu lines up with the page title. */}
      <div className="h-18 shrink-0 flex items-center justify-between px-2">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 flex items-center justify-center bg-darkblue text-sapling font-bold rounded-lg">
            D
          </span>
          <span className="text-lg font-semibold text-darkblue">DevCollab</span>
        </div>

        <button
          onClick={onClose}
          className="md:hidden p-1 text-slate-500 rounded-lg hover:bg-slate-100 cursor-pointer"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      {/* Main menu */}
      <nav className="mt-7 space-y-1">
        {menuLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose} // on phones, close the menu after choosing a page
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
      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-3 px-4 py-2.5 text-base font-medium text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
      >
        <LogOut size={20} />
        Log out
      </button>
    </aside>
  );
}

export default Slidebar;
