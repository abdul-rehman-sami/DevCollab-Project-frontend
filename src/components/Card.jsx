import { Paperclip, CircleDashed, MessageSquare, Clock } from "lucide-react";

// Colour for each tag name
const tagColors = {
  Web: "bg-sky-100 text-sky-700",
  SaaS: "bg-amber-100 text-amber-700",
  Mobile: "bg-purple-100 text-purple-700",
};

// One task card on the board.
// "task" looks like:
// { client, title, person, tags, files, progress, comments, daysLeft }
function Card({ task }) {
  // First letters of the person's name, e.g. "Ali Khan" -> "AK"
  const initials = task.person
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md">
      {/* Client name */}
      <p className="text-xs text-slate-400">Client: {task.client}</p>

      {/* Task title */}
      <h3 className="mt-1 font-semibold text-sm text-slate-900">{task.title}</h3>

      {/* Person + tags */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 flex items-center justify-center text-[10px] font-semibold bg-sapling text-darkblue rounded-full">
            {initials}
          </span>
          <span className="text-xs text-slate-500">{task.person}</span>
        </div>

        <div className="flex gap-1">
          {task.tags.map((tag) => (
            <span key={tag} className={"px-2 py-0.5 text-[10px] font-medium rounded " + tagColors[tag]}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom row: files, progress, comments, days left */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <Paperclip size={13} /> {task.files}
        </span>

        {/* Only show progress and comments if the task has them */}
        {task.progress && (
          <span className="flex items-center gap-1">
            <CircleDashed size={13} /> {task.progress}%
          </span>
        )}
        {task.comments && (
          <span className="flex items-center gap-1">
            <MessageSquare size={13} /> {task.comments}
          </span>
        )}

        {task.daysLeft && (
          <span className="ml-auto flex items-center gap-1">
            <Clock size={13} /> {task.daysLeft}d
          </span>
        )}
      </div>
    </div>
  );
}

export default Card;
