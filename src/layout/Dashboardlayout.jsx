import { useState } from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import { Menu } from "lucide-react";
import Slidebar from "../components/Slidebar";
import ProfileMenu from "../components/ProfileMenu";

// The layout for every logged-in page:
//  - sidebar on the left
//  - header at the top (greeting, profile icon)
//  - the page below the header
function DashboardLayout() {
  // The logged-in user, passed down from ProtectedRoute
  const user = useOutletContext();

  // On phones the sidebar is hidden. This says if it is open.
  const [menuOpen, setMenuOpen] = useState(false);

  // First name only, e.g. "Ali Khan" -> "Ali"
  const firstName = user.name.split(" ")[0];

  // Today's date, e.g. "Monday, 7 December"
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* ---------- SIDEBAR ---------- */}
      <Slidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Dark layer behind the sidebar on phones. Click it to close the sidebar. */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ---------- RIGHT SIDE ---------- */}
      <div className="flex-1 min-w-0">
        {/* ---------- HEADER (stays at the top when you scroll) ---------- */}
        <header className="sticky top-0 z-10 h-18 flex items-center gap-4 px-4 sm:px-8 bg-white border-b border-slate-200">
          {/* Menu button: only on phones, opens the sidebar */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 text-darkblue rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Greeting */}
          <div>
            <p className="text-lg font-semibold text-darkblue">Welcome back, {firstName}!</p>
            <p className="text-xs text-slate-400">{today}</p>
          </div>

          {/* Right side of the header: profile icon */}
          <div className="ml-auto">
            <ProfileMenu user={user} />
          </div>
        </header>

        {/* ---------- PAGE (Home, Workspace, Tasks, ...) ---------- */}
        <main className="p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
