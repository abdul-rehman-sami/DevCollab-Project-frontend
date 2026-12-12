import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Plus } from "lucide-react";
import Workspacecard from "../components/Workspacecard";
import WorkspaceForm from "../components/WorkspaceForm";
import WorkspaceDetails from "../components/WorkspaceDetails";

// The sidebar and top bar come from DashboardLayout,
// so this file only has what is inside the page.
function Workspace() {
  const navigate = useNavigate();

  // The logged-in user, passed down from DashboardLayout.
  // Only an owner can create, edit or delete workspaces.
  const user = useOutletContext();
  const isOwner = user.role === "owner";

  // Every workspace the user created or was added to
  const [workspaces, setWorkspaces] = useState([]);

  // true while loading them from the backend
  const [loading, setLoading] = useState(true);

  // Which pop-up is open?
  const [showCreateForm, setShowCreateForm] = useState(false); // "New Workspace" form
  const [editing, setEditing] = useState(null); // the workspace being edited (or null)
  const [viewing, setViewing] = useState(null); // the workspace being viewed (or null)

  // Load the workspaces once, when the page opens
  useEffect(() => {
    async function loadWorkspaces() {
      try {
        const response = await fetch("/api/workspaces");
        const data = await response.json();

        if (response.ok) {
          setWorkspaces(data.workspaces);
        }
      } catch {
        // Backend not reachable: just show the empty list
      }

      setLoading(false);
    }

    loadWorkspaces();
  }, []);

  // CREATE: the form saved a new workspace
  function handleCreated(newWorkspace) {
    setWorkspaces([newWorkspace, ...workspaces]); // add it to the top of the list
    setShowCreateForm(false);
  }

  // EDIT: the form saved changes
  function handleUpdated(updatedWorkspace) {
    // Swap the old version in the list for the new one
    setWorkspaces(
      workspaces.map((workspace) =>
        workspace._id === updatedWorkspace._id ? updatedWorkspace : workspace
      )
    );
    setEditing(null);
  }

  // DELETE: ask first, then delete in the backend and remove from the list
  async function handleDelete(workspaceToDelete) {
    const sure = window.confirm(`Delete "${workspaceToDelete.title}"? This can't be undone.`);
    if (!sure) return;

    try {
      const response = await fetch("/api/workspaces/" + workspaceToDelete._id, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.message);
        return;
      }

      setWorkspaces(workspaces.filter((workspace) => workspace._id !== workspaceToDelete._id));
      setViewing(null); // close the details pop-up if it was open
    } catch {
      alert("Can't reach the server. Is the backend running?");
    }
  }

  return (
    <div >
      {/* Page title + "New Workspace" button */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-darkblue">Workspace</h1>

        {/* Only an owner can create a workspace */}
        {isOwner && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-xl hover:opacity-90 cursor-pointer"
          >
            <Plus size={18} />
            New Workspace
          </button>
        )}
      </div>

      {/* 1. Loading */}
      {loading && <p className="mt-8 text-slate-400">Loading...</p>}

      {/* 2. Nothing yet */}
      {!loading && workspaces.length === 0 && (
        <div className="mt-8 py-16 text-center border-2 border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-500">No workspaces yet.</p>
          <p className="mt-1 text-sm text-slate-400">Click "New Workspace" to create your first one.</p>
        </div>
      )}

      {/* 3. The list of cards */}
      {!loading && workspaces.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((workspace) => (
            <Workspacecard
              key={workspace._id}
              workspace={workspace}
              onOpen={() => navigate(`/workspace/${workspace._id}/tasks`)}
              onView={() => setViewing(workspace)}
              onEdit={isOwner ? () => setEditing(workspace) : undefined}
              onDelete={isOwner ? () => handleDelete(workspace) : undefined}
            />
          ))}
        </div>
      )}

      {/* ---------- POP-UPS (only one is open at a time) ---------- */}

      {/* Create */}
      {showCreateForm && (
        <WorkspaceForm onClose={() => setShowCreateForm(false)} onSaved={handleCreated} />
      )}

      {/* Edit */}
      {editing && (
        <WorkspaceForm
          workspace={editing}
          onClose={() => setEditing(null)}
          onSaved={handleUpdated}
        />
      )}

      {/* Read (view details) */}
      {viewing && (
        <WorkspaceDetails
          workspace={viewing}
          onClose={() => setViewing(null)}
          onEdit={
            isOwner
              ? () => {
                  setEditing(viewing); // open the edit form...
                  setViewing(null); // ...and close the details
                }
              : undefined
          }
          onDelete={isOwner ? () => handleDelete(viewing) : undefined}
        />
      )}
    </div>
  );
}

export default Workspace;
