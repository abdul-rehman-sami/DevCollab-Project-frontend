import { useEffect, useState } from "react";
import { X } from "lucide-react";

// A pop-up form to create a new task OR edit one.
//   workspaceId        -> the workspace this task belongs to (needed when creating)
//   task                -> (optional) the task to edit. Leave it out to create a new one.
//   onClose()           -> called when the user clicks Cancel or X
//   onSaved(task)        -> called after the backend saved it
//   isOwner             -> false for a member, who can only change the status
function TaskForm({ workspaceId, task, onClose, onSaved, isOwner = true }) {
  // Are we editing? (true if a task was given)
  const isEditing = task !== undefined;

  // A member editing a task may only touch the status.
  // Everything else is shown, but locked.
  const statusOnly = isEditing && !isOwner;

  // Form values. When editing, start with the task's current values.
  const [title, setTitle] = useState(isEditing ? task.title : "");
  const [description, setDescription] = useState(isEditing ? task.description : "");
  const [priority, setPriority] = useState(isEditing ? task.priority : "Medium");
  const [status, setStatus] = useState(isEditing ? task.status : "To Do");
  // The date input needs "2026-12-20", so we keep only the first 10 letters of the saved date
  const [dueDate, setDueDate] = useState(
    isEditing && task.dueDate ? task.dueDate.slice(0, 10) : ""
  );

  // Who the task is given to (one user id, or "" for nobody)
  const [assignedTo, setAssignedTo] = useState(
    isEditing && task.assignedTo ? task.assignedTo._id : ""
  );

  // Everyone who can be given this task, and what's typed in the search box
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState("");

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // true while waiting for the backend

  // The people who can be given this task are the ones who can open the
  // workspace: the one who created it, plus the members added to it.
  useEffect(() => {
    async function loadPeople() {
      try {
        const response = await fetch("/api/workspaces/" + workspaceId);
        const data = await response.json();

        if (response.ok) {
          const workspace = data.workspace;
          const everyone = [workspace.createdBy, ...workspace.members];

          // The creator can also be in the members list, so drop repeats
          setPeople(
            everyone.filter(
              (person, index) =>
                everyone.findIndex((other) => other._id === person._id) === index
            )
          );
        }
      } catch {
        // Backend not reachable: just show no search results
      }
    }

    loadPeople();
  }, [workspaceId]);

  // The person this task is given to right now (or undefined).
  // A member isn't picking anyone, so just show what the task already has.
  const assignee = statusOnly
    ? task.assignedTo || undefined
    : people.find((person) => person._id === assignedTo);

  // People matching the search box
  const searchResults =
    search.trim() === ""
      ? []
      : people.filter(
          (person) =>
            person.name.toLowerCase().includes(search.toLowerCase()) ||
            person.email.toLowerCase().includes(search.toLowerCase())
        );

  // Runs when the user clicks "Create" or "Save"
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // 1. Title must be filled (a member isn't changing it)
    if (!statusOnly && title.trim() === "") {
      setError("Please enter a title.");
      return;
    }

    // 2. Send the details to the backend, which saves them in the database
    setError("");
    setSaving(true);

    try {
      // Creating -> POST /api/tasks
      // Editing  -> PUT  /api/tasks/<id>
      const url = isEditing ? "/api/tasks/" + task._id : "/api/tasks";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        // A member sends the status on its own: the backend ignores
        // anything else they send, so there is no point sending it.
        body: JSON.stringify(
          statusOnly
            ? { status }
            : {
                title,
                description,
                assignedTo,
                priority,
                status,
                dueDate,
                workspaceId,
              }
        ),
      });

      const data = await response.json();

      // 3. If the backend says no, show its message
      if (!response.ok) {
        setError(data.message);
        setSaving(false);
        return;
      }

      // 4. Saved! Give the task to the page, which closes this form
      onSaved(data.task);
    } catch {
      setError("Can't reach the server. Is the backend running?");
      setSaving(false);
    }
  }

  // Same style for every input box
  const inputStyle =
    "w-full px-3 py-2.5 text-sm text-darkblue bg-white border border-slate-200 rounded-lg outline-none focus:border-darkblue disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed";
  const labelStyle = "block mb-1.5 text-sm font-medium text-slate-700";

  return (
    // Dark see-through background over the whole page
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40">
      {/* White box */}
      <div className="w-full max-w-lg max-h-full overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl">
        {/* Heading + close button */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-darkblue">
            {statusOnly ? "Update Status" : isEditing ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Why most of the form is greyed out, for a member */}
          {statusOnly && (
            <p className="p-2.5 text-sm text-slate-600 bg-slate-50 rounded-lg">
              You can change the status of this task. Only an owner can change
              the other details.
            </p>
          )}

          {/* Title */}
          <div>
            <label htmlFor="title" className={labelStyle}>Title</label>
            <input
              id="title"
              type="text"
              placeholder="Design the navbar"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputStyle}
              disabled={statusOnly}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelStyle}>Description</label>
            <textarea
              id="description"
              rows={3}
              placeholder="Add links and the logo."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={inputStyle}
              disabled={statusOnly}
            />
          </div>

          {/* Assigned to: search a member of this workspace, then pick one */}
          <div>
            <label htmlFor="assignedTo" className={labelStyle}>Assigned To</label>

            {assignee ? (
              // Already given to someone: show them, with an X to undo it
              <div className="flex items-center gap-3 px-3 py-2 bg-sapling/40 rounded-lg">
                <span className="w-9 h-9 shrink-0 flex items-center justify-center text-xs font-semibold bg-darkblue text-sapling rounded-full">
                  {assignee.name.charAt(0).toUpperCase()}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-darkblue truncate">{assignee.name}</p>
                  <p className="text-xs text-slate-500 truncate">{assignee.email}</p>
                </div>
                {/* A member can't change who the task is given to */}
                {!statusOnly && (
                  <button
                    type="button"
                    onClick={() => setAssignedTo("")}
                    className="p-1.5 text-slate-500 rounded-lg hover:bg-white/60 cursor-pointer"
                    aria-label={`Unassign ${assignee.name}`}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ) : statusOnly ? (
              // A member can't give the task to anyone
              <p className="px-3 py-2.5 text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg">
                Not assigned
              </p>
            ) : (
              <div className="relative">
                <input
                  id="assignedTo"
                  type="text"
                  placeholder="Search by name or email"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className={inputStyle}
                />

                {/* Matching people, click one to give them the task */}
                {searchResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg">
                    {searchResults.map((person) => (
                      <button
                        key={person._id}
                        type="button"
                        onClick={() => {
                          setAssignedTo(person._id);
                          setSearch("");
                        }}
                        className="flex items-center gap-3 w-full px-3 py-2 text-left hover:bg-slate-50 cursor-pointer"
                      >
                        <span className="w-8 h-8 shrink-0 flex items-center justify-center text-xs font-semibold bg-darkblue text-sapling rounded-full">
                          {person.name.charAt(0).toUpperCase()}
                        </span>
                        <span className="min-w-0">
                          <p className="text-sm text-darkblue truncate">{person.name}</p>
                          <p className="text-xs text-slate-400 truncate">{person.email}</p>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Priority + Status side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="priority" className={labelStyle}>Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className={inputStyle}
                disabled={statusOnly}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div>
              <label htmlFor="status" className={labelStyle}>Status</label>
              <select
                id="status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className={inputStyle}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
          </div>

          {/* Due date */}
          <div>
            <label htmlFor="dueDate" className={labelStyle}>Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className={inputStyle}
              disabled={statusOnly}
            />
          </div>

          {/* Error message (only shows when there is an error) */}
          {error && (
            <p className="p-2.5 text-sm text-red-600 bg-red-50 rounded-lg">{error}</p>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-lg hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Saving..." : isEditing ? "Save changes" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
