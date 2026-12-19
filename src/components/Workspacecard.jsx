import { CalendarDays, User, Eye, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../utils/workspaceHelpers";
import { StatusBadge, PriorityBadge } from "./Badges";

// One workspace shown as a card, with View, Edit and Delete buttons.
// Clicking the card itself opens the workspace's tasks page.
//   workspace -> { title, description, assignedTo, priority, status, dueDate, members }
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

  // The people added to this workspace. We show the first 3 as circles.
  // Someone whose account was deleted comes back empty, so leave them out.
  const members = (workspace.members || []).filter((member) => member && member.name);

  return (
    <div
      onClick={onOpen}
      className="flex flex-col p-5 bg-white border border-slate-200 rounded-2xl shadow-sm transition hover:shadow-md hover:border-darkblue/30 cursor-pointer"
    >
      {/* Top row: labels on the left, buttons on the right */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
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

      {/* First letter + title + description */}
      <div className="mt-4 flex items-start gap-3">
        <span className="w-11 h-11 shrink-0 flex items-center justify-center text-lg font-bold text-sapling bg-darkblue rounded-xl">
          {workspace.title.charAt(0).toUpperCase()}
        </span>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-darkblue truncate">{workspace.title}</h3>

          {workspace.description && (
            // line-clamp-2 = show at most 2 lines, the rest is in "View"
            <p className="mt-0.5 text-sm text-slate-500 line-clamp-2">{workspace.description}</p>
          )}

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
            <User size={13} />
            {workspace.assignedTo || "Not assigned"}
          </p>
        </div>
      </div>

      {/* Bottom row: members + due date (mt-auto pushes it to the bottom) */}
      <div className="mt-auto pt-4 flex items-center justify-between gap-2">
        {/* The first 3 members as overlapping circles, then how many there are */}
        <span className="flex items-center gap-2">
          <span className="flex items-center">
            {members.slice(0, 3).map((member) => (
              <span
                key={member._id}
                title={member.name}
                className="w-7 h-7 -ml-2 first:ml-0 flex items-center justify-center text-[10px] font-semibold text-darkblue bg-sapling border-2 border-white rounded-full"
              >
                {member.name.charAt(0).toUpperCase()}
              </span>
            ))}

            {members.length > 3 && (
              <span className="w-7 h-7 -ml-2 flex items-center justify-center text-[10px] font-semibold text-slate-600 bg-slate-100 border-2 border-white rounded-full">
                +{members.length - 3}
              </span>
            )}
          </span>

          <span className="text-xs font-medium text-slate-500">
            {members.length} {members.length === 1 ? "member" : "members"}
          </span>
        </span>

        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <CalendarDays size={14} />
          {formatDate(workspace.dueDate)}
        </span>
      </div>
    </div>
  );
}

export default Workspacecard;
