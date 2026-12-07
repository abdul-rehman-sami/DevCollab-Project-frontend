import { CalendarDays, User, Eye, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../utils/workspaceHelpers";
import { StatusBadge, PriorityBadge } from "./Badges";

// One workspace shown as a card, with View, Edit and Delete buttons.
//   workspace -> { title, description, assignedTo, priority, status, dueDate }
//   onView(), onEdit(), onDelete() -> called when a button is clicked
function Workspacecard({ workspace, onView, onEdit, onDelete }) {
  // Same style for the 3 small buttons
  const iconButton = "p-1.5 text-slate-400 rounded-lg hover:bg-slate-100 cursor-pointer";

  return (
    <div className="flex flex-col p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md">
      {/* Top row: labels on the left, buttons on the right */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-10">
          <StatusBadge status={workspace.status} />
          <PriorityBadge priority={workspace.priority} />
        </div>

        <div className="flex -mt-1 -mr-1">
          <button onClick={onView} className={iconButton + " hover:text-darkblue"} aria-label="View">
            <Eye size={17} />
          </button>
          <button onClick={onEdit} className={iconButton + " hover:text-darkblue"} aria-label="Edit">
            <Pencil size={17} />
          </button>
          <button onClick={onDelete} className={iconButton + " hover:text-red-600"} aria-label="Delete">
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      {/* Title + description (click the title to view it) */}
      <button
        onClick={onView}
        className="mt-3 text-left text-lg font-semibold text-darkblue hover:underline cursor-pointer"
      >
        {workspace.title}
      </button>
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
