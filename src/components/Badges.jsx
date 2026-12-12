import { Flag } from "lucide-react";

// Same look for both labels: no outline, no background, small text
const badgeStyle =
  "inline-flex items-center gap-1.5 text-xs font-medium text-slate-700";

// Flag colour for each priority
const priorityFlagColors = {
  High: "text-red-500",
  Medium: "text-amber-500",
  Low: "text-emerald-500",
};

// Text colour for each status
const statusColors = {
  "To Do": "text-red-600",
  "In Progress": "text-blue-600",
  Done: "text-emerald-600",
  Completed: "text-emerald-600",
};

// Status label, e.g.  In Progress
export function StatusBadge({ status }) {
  return (
    <span className={"inline-flex items-center text-sm font-bold " + statusColors[status]}>
      {status}
    </span>
  );
}

// Priority label, e.g.  ⚑ Medium
export function PriorityBadge({ priority }) {
  return (
    <span className={badgeStyle}>
      <Flag size={12} className={priorityFlagColors[priority]} fill="currentColor" />
      {priority}
    </span>
  );
}
