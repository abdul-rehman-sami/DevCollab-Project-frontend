import { X, User, Users, CalendarDays, Clock, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../utils/workspaceHelpers";
import { StatusBadge, PriorityBadge } from "./Badges";

// A pop-up that shows all the details of one workspace (the "read" option).
//   workspace -> the workspace to show
//   onClose() -> called when a button is clicked
//   onEdit(), onDelete() -> leave them out to hide those buttons (non-owners)
function WorkspaceDetails({ workspace, onClose, onEdit, onDelete }) {
  return (
    // Dark see-through background over the whole page
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40">
      {/* White box */}
      <div className="w-full max-w-lg max-h-full overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl">
        {/* Labels + close button */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-10">
            <StatusBadge status={workspace.status} />
            <PriorityBadge priority={workspace.priority} />
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Title */}
        <h2 className="mt-4 text-2xl font-semibold text-darkblue" >{workspace.title}</h2>

        {/* Full description (whitespace-pre-line keeps the line breaks) */}
        <p className="mt-3 text-sm text-slate-600 whitespace-pre-line">
          {workspace.description || "No description."}
        </p>

        {/* Details */}
        <div className="mt-6 space-y-3 text-sm text-slate-600">
          <p className="flex items-center gap-2">
            <User size={16} className="text-slate-400" />
            <span className="w-24 text-slate-400">Assigned to</span>
            {workspace.assignedTo || "Not assigned"}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays size={16} className="text-slate-400" />
            <span className="w-24 text-slate-400">Due date</span>
            {formatDate(workspace.dueDate)}
          </p>
          <p className="flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            <span className="w-24 text-slate-400">Created</span>
            {formatDate(workspace.createdAt)}
          </p>
        </div>

        {/* Members, each with a profile picture (first letter) and email */}
        <div className="mt-5">
          <p className="flex items-center gap-2 text-sm text-slate-400">
            <Users size={16} />
            Members
          </p>

          {workspace.members.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600">No members</p>
          ) : (
            <div className="mt-2 space-y-2">
              {workspace.members.map((member) => (
                <div key={member._id} className="flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-lg">
                  <span className="w-9 h-9 shrink-0 flex items-center justify-center text-xs font-semibold bg-darkblue text-sapling rounded-full">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-darkblue truncate">{member.name}</p>
                    <p className="text-xs text-slate-500 truncate">{member.email}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buttons: only an owner can edit or delete */}
        {(onEdit || onDelete) && (
          <div className="mt-8 flex justify-end gap-3">
            {onDelete && (
              <button
                onClick={onDelete}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 cursor-pointer"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
            {onEdit && (
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-lg hover:opacity-90 cursor-pointer"
              >
                <Pencil size={16} />
                Edit
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkspaceDetails;
