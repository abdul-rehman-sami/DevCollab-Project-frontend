import { useState } from "react";
import { X } from "lucide-react";

// A pop-up form to create a new workspace OR edit one.
//   workspace          -> (optional) the workspace to edit. Leave it out to create a new one.
//   onClose()          -> called when the user clicks Cancel or X
//   onSaved(workspace) -> called after the backend saved it
function WorkspaceForm({ workspace, onClose, onSaved }) {
  // Are we editing? (true if a workspace was given)
  const isEditing = workspace !== undefined;

  // Form values. When editing, start with the workspace's current values.
  const [title, setTitle] = useState(isEditing ? workspace.title : "");
  const [description, setDescription] = useState(isEditing ? workspace.description : "");
  const [assignedTo, setAssignedTo] = useState(isEditing ? workspace.assignedTo : "");
  const [priority, setPriority] = useState(isEditing ? workspace.priority : "Medium");
  const [status, setStatus] = useState(isEditing ? workspace.status : "To Do");
  // The date input needs "2026-12-20", so we keep only the first 10 letters of the saved date
  const [dueDate, setDueDate] = useState(
    isEditing && workspace.dueDate ? workspace.dueDate.slice(0, 10) : ""
  );

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // true while waiting for the backend

  // Runs when the user clicks "Create" or "Save"
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // 1. Title must be filled
    if (title.trim() === "") {
      setError("Please enter a title.");
      return;
    }

    // 2. Send the details to the backend, which saves them in the database
    setError("");
    setSaving(true);

    try {
      // Creating -> POST /api/workspaces
      // Editing  -> PUT  /api/workspaces/<id>
      const url = isEditing ? "/api/workspaces/" + workspace._id : "/api/workspaces";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, assignedTo, priority, status, dueDate }),
      });

      const data = await response.json();

      // 3. If the backend says no, show its message
      if (!response.ok) {
        setError(data.message);
        setSaving(false);
        return;
      }

      // 4. Saved! Give the workspace to the page, which closes this form
      onSaved(data.workspace);
    } catch {
      setError("Can't reach the server. Is the backend running?");
      setSaving(false);
    }
  }

  // Same style for every input box
  const inputStyle =
    "w-full px-3 py-2.5 text-sm text-darkblue bg-white border border-slate-200 rounded-lg outline-none focus:border-darkblue";
  const labelStyle = "block mb-1.5 text-sm font-medium text-slate-700";

  return (
    // Dark see-through background over the whole page
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40">
      {/* White box */}
      <div className="w-full max-w-lg max-h-full overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl">
        {/* Heading + close button */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-darkblue">
            {isEditing ? "Edit Workspace" : "New Workspace"}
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
          {/* Title */}
          <div>
            <label htmlFor="title" className={labelStyle}>Title</label>
            <input
              id="title"
              type="text"
              placeholder="Create Login Page"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelStyle}>Description</label>
            <textarea
              id="description"
              rows={3}
              placeholder="Develop a responsive login page."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Assigned to */}
          <div>
            <label htmlFor="assignedTo" className={labelStyle}>Assigned To</label>
            <input
              id="assignedTo"
              type="text"
              placeholder="Developer's name"
              value={assignedTo}
              onChange={(event) => setAssignedTo(event.target.value)}
              className={inputStyle}
            />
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

export default WorkspaceForm;
