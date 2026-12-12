import { Mail, Briefcase, Pencil, Trash2 } from "lucide-react";

// One member shown as a card.
//   member -> { name, email, role, position }
//   onEdit(), onDelete() -> called when a button is clicked.
//                           Leave them out to hide those buttons (non-owners).
function Membercard({ member, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md">
      {/* Initial, e.g. "A" for "Ali Khan" */}
      <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-darkblue text-sapling font-semibold rounded-full">
        {member.name.charAt(0).toUpperCase()}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-semibold text-darkblue truncate">{member.name}</p>
          <span className="text-[11px] font-medium text-slate-500">
            {member.role === "owner" ? "Owner" : "Member"}
          </span>
        </div>
        {member.position && (
          <p className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500">
            <Briefcase size={13} />
            {member.position}
          </p>
        )}
        {member.email && (
          <p className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500 truncate">
            <Mail size={13} />
            {member.email}
          </p>
        )}
      </div>

      {onEdit && (
        <button
          onClick={onEdit}
          className="p-1.5 text-slate-400 rounded-lg hover:bg-slate-100 hover:text-darkblue cursor-pointer"
          aria-label="Edit"
        >
          <Pencil size={17} />
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          className="p-1.5 text-slate-400 rounded-lg hover:bg-slate-100 hover:text-red-600 cursor-pointer"
          aria-label="Remove"
        >
          <Trash2 size={17} />
        </button>
      )}
    </div>
  );
}

export default Membercard;
