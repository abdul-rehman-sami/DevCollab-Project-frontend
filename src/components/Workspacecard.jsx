import { CalendarDays, User, Eye, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../utils/workspaceHelpers";
import { StatusBadge, PriorityBadge } from "./Badges";

// One workspace shown as a card, with View, Edit and Delete buttons.
// Clicking the card itself opens the workspace's tasks page.
//   workspace -> { title, description, assignedTo, priority, status, dueDate }
//   onOpen(), onView() -> called when a button is clicked
//   onEdit(), onDelete() -> leave them out to hide those buttons (non-owners)
function Workspacecard({ workspace, onOpen, onView, onEdit, onDelete }) {
  // Same style for the 3 small buttons
  const iconButton = "p-1.5 text-slate-400 rounded-lg hover:bg-slate-100 cursor-pointer";

  // Icon buttons sit on top of the clickable card, so stop the click
  // from reaching the card underneath them.
  function stopAnd(handler) {
    return (event) => {
      event.stopPropagation();
      handler();
    };
  }

  return (
    <div
      onClick={onOpen}
      className="flex flex-col p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md cursor-pointer"
    >
      {/* Top row: labels on the left, buttons on the right */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-10">
          <StatusBadge status={workspace.status} />
          <PriorityBadge priority={workspace.priority} />
        </div>

        <div className="flex -mt-1 -mr-1">
          <button onClick={stopAnd(onView)} className={iconButton + " hover:text-darkblue"} aria-label="View">
            <Eye size={17} />
          </button>
          {onEdit && (
            <button onClick={stopAnd(onEdit)} className={iconButton + " hover:text-darkblue"} aria-label="Edit">
              <Pencil size={17} />
            </button>
          )}
          {onDelete && (
            <button onClick={stopAnd(onDelete)} className={iconButton + " hover:text-red-600"} aria-label="Delete">
              <Trash2 size={17} />
            </button>
          )}
        </div>
      </div>

      {/* Title + description */}
      <h3 className="mt-3 text-lg font-semibold text-darkblue">{workspace.title}</h3>
      {workspace.description && (
        // line-clamp-2 = show at most 2 lines, the rest is in "View"
        <p className="mt-1 text-sm text-slate-500 line-clamp-2">{workspace.description}</p>
      )}

      {/* Bottom row: assigned to + due date (mt-auto pushes it to the bottom) */}
      <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <User size={14} />
          {workspace.assignedTo || "Not assigned"}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} />
          {formatDate(workspace.dueDate)}
        </span>
      </div>
    </div>
  );
}

export default Workspacecard;
