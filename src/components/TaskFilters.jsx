import { Search, X } from "lucide-react";
import { noFilters, isFiltering } from "../utils/workspaceHelpers";

// The search and filter bar above the task list.
//   filters           -> { search, status, priority, assignee }
//   onChange(filters) -> called with the new filters whenever one changes
//   people            -> everyone the tasks are given to: [{ _id, name }]
//   shown / total     -> how many tasks are on screen, out of how many there are
function TaskFilters({ filters, onChange, people, shown, total }) {
  // Change one filter and keep the others as they are
  function update(name, value) {
    onChange({ ...filters, [name]: value });
  }

  // Same style for the 3 drop-downs
  const selectStyle =
    "px-3 py-2.5 text-sm text-darkblue bg-white border border-slate-200 rounded-xl outline-none focus:border-darkblue cursor-pointer";

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        {/* Search the title and the description */}
        <div className="relative flex-1 min-w-48">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search tasks"
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            className="w-full pl-9 pr-3 py-2.5 text-sm text-darkblue bg-white border border-slate-200 rounded-xl outline-none focus:border-darkblue"
            aria-label="Search tasks"
          />
        </div>

        {/* Status */}
        <select
          value={filters.status}
          onChange={(event) => update("status", event.target.value)}
          className={selectStyle}
          aria-label="Filter by status"
        >
          <option value="All">All statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        {/* Priority */}
        <select
          value={filters.priority}
          onChange={(event) => update("priority", event.target.value)}
          className={selectStyle}
          aria-label="Filter by priority"
        >
          <option value="All">All priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {/* Assigned to */}
        <select
          value={filters.assignee}
          onChange={(event) => update("assignee", event.target.value)}
          className={selectStyle}
          aria-label="Filter by assignee"
        >
          <option value="All">Anyone</option>
          <option value="none">Not assigned</option>
          {people.map((person) => (
            <option key={person._id} value={person._id}>
              {person.name}
            </option>
          ))}
        </select>

        {/* Clear: only shows while something is filtered */}
        {isFiltering(filters) && (
          <button
            onClick={() => onChange(noFilters)}
            className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-500 rounded-xl hover:bg-slate-100 hover:text-darkblue cursor-pointer"
          >
            <X size={15} />
            Clear
          </button>
        )}
      </div>

      {/* How many are left after filtering */}
      {isFiltering(filters) && (
        <p className="mt-3 text-sm text-slate-400">
          Showing {shown} of {total} {total === 1 ? "task" : "tasks"}
        </p>
      )}
    </div>
  );
}

export default TaskFilters;
