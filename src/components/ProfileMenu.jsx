import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Mail, CalendarDays, ChevronDown } from "lucide-react";

// The round profile button in the top right corner.
// Click it to see the user's details and a Log out button.
function ProfileMenu({ user }) {
  const navigate = useNavigate();

  // Is the box open?
  const [open, setOpen] = useState(false);

  // First letters of the name, e.g. "Ali Khan" -> "AK"
  const initials = user.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  // Date the account was made, e.g. "7 Dec 2026"
  const joinedDate = new Date(user.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // Log out: ask the backend to delete the token cookie, then go to the login page
  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    navigate("/");
  }

  return (
    <div className="relative">
      {/* Profile button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 p-1 rounded-full hover:bg-slate-100 cursor-pointer"
        aria-label="Open profile"
      >
        <span className="w-10 h-10 flex items-center justify-center text-sm font-semibold bg-darkblue text-sapling rounded-full ring-2 ring-sapling">
          {initials}
        </span>
        <ChevronDown size={16} className="text-slate-400" />
      </button>

      {/* The box (only shows when open) */}
      {open && (
        <>
          {/* Invisible layer over the whole page: click anywhere to close the box */}
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />

          <div className="absolute right-0 mt-2 w-72 z-20 p-5 bg-white border border-slate-200 rounded-2xl shadow-xl">
            {/* Big initials + name */}
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 flex items-center justify-center text-lg font-semibold bg-darkblue text-sapling rounded-full">
                {initials}
              </span>
              <p className="font-semibold text-darkblue">{user.name}</p>
            </div>

            {/* Details */}
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <Mail size={16} className="text-slate-400" />
                {user.email}
              </p>
              <p className="flex items-center gap-2">
                <CalendarDays size={16} className="text-slate-400" />
                Joined {joinedDate}
              </p>
            </div>

            {/* Log out button */}
            <button
              onClick={handleLogout}
              className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-xl hover:opacity-90 cursor-pointer"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ProfileMenu;
