import { useEffect, useState } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router-dom";
import { ArrowLeft, Info, Plus } from "lucide-react";
import Taskcard from "../../components/Taskcard";
import TaskForm from "../../components/TaskForm";
import TaskDetails from "../../components/TaskDetails";
import WorkspaceDetails from "../../components/WorkspaceDetails";
import TaskFilters from "../../components/TaskFilters";
import { noFilters, matchesFilters } from "../../utils/workspaceHelpers";

// The sidebar and top bar come from DashboardLayout,
// so this file only has what is inside the page.
// The tasks of one workspace. Opened from the workspace card.
function Tasks() {
  const { workspaceId } = useParams();
  const navigate = useNavigate();

  // The logged-in user, passed down from DashboardLayout.
  // A member can only change a task's status, not its other details.
  // Deleting a task is open to everyone in the workspace.
  const user = useOutletContext();
  const isOwner = user.role === "owner";

  // The workspace these tasks belong to (used for the page title)
  const [workspace, setWorkspace] = useState(null);

  // All tasks of this workspace
  const [tasks, setTasks] = useState([]);

  // true while loading from the backend
  const [loading, setLoading] = useState(true);

  // What the filter bar is set to: search words, status, priority, assignee
  const [filters, setFilters] = useState(noFilters);

  // Which pop-up is open?
  const [showCreateForm, setShowCreateForm] = useState(false); // "New Task" form
  const [editing, setEditing] = useState(null); // the task being edited (or null)
  const [viewing, setViewing] = useState(null); // the task being viewed (or null)
  const [showInfo, setShowInfo] = useState(false); // workspace details pop-up

  // Load the workspace and its tasks once, when the page opens
  useEffect(() => {
    async function loadData() {
      try {
        const [workspaceResponse, tasksResponse] = await Promise.all([
          fetch("/api/workspaces/" + workspaceId),
          fetch("/api/tasks?workspaceId=" + workspaceId),
        ]);

        const workspaceData = await workspaceResponse.json();
        const tasksData = await tasksResponse.json();

        if (workspaceResponse.ok) setWorkspace(workspaceData.workspace);
        if (tasksResponse.ok) setTasks(tasksData.tasks);
      } catch {
        // Backend not reachable: just show the empty list
      }

      setLoading(false);
    }

    loadData();
  }, [workspaceId]);

  // CREATE: the form saved a new task
  function handleCreated(newTask) {
    setTasks([newTask, ...tasks]); // add it to the top of the list
    setShowCreateForm(false);
  }

  // EDIT: the form saved changes
  function handleUpdated(updatedTask) {
    // Swap the old version in the list for the new one
    setTasks(tasks.map((task) => (task._id === updatedTask._id ? updatedTask : task)));
    setEditing(null);
  }

  // DELETE: ask first, then delete in the backend and remove from the list
  async function handleDelete(taskToDelete) {
    const sure = window.confirm(`Delete "${taskToDelete.title}"? This can't be undone.`);
    if (!sure) return;

    try {
      const response = await fetch("/api/tasks/" + taskToDelete._id, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.message);
        return;
      }

      setTasks(tasks.filter((task) => task._id !== taskToDelete._id));
    } catch {
      alert("Can't reach the server. Is the backend running?");
    }
  }

  // The tasks that pass the filter bar: this is what the page shows
  const visibleTasks = tasks.filter((task) => matchesFilters(task, filters));

  // Everyone who can be picked in the filter bar's "Assigned to" drop-down:
  // this workspace's members, plus anyone a task is still given to who has
  // since been removed from it. The owner is left out of this list.
  const owner = workspace ? workspace.createdBy : null;
  const people = [];

  // Add one person, unless they are the owner or already in the list
  function addPerson(person) {
    if (!person) return;
    if (owner && person._id === owner._id) return;
    if (people.some((other) => other._id === person._id)) return;

    people.push(person);
  }

  (workspace && workspace.members ? workspace.members : []).forEach((member) =>
    addPerson(member)
  );
  tasks.forEach((task) => addPerson(task.assignedTo));

  people.sort((personA, personB) => personA.name.localeCompare(personB.name));

  return (
    <div>
      {/* Back to the workspaces list */}
      <button
        onClick={() => navigate("/workspace")}
        className="-mt-2 sm:-mt-5 flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-darkblue cursor-pointer"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Breadcrumb: Workspace > Tasks */}
      <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-500">
        <button
          onClick={() => navigate("/workspace")}
          className="hover:text-darkblue cursor-pointer"
        >
          Workspace
        </button>
        <span>&gt;</span>
        <span className="text-darkblue">Tasks</span>
      </p>

      {/* Page title + "New Task" button */}
      <div className="mt-2 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-darkblue">
          {workspace ? workspace.title : "Tasks"}
        </h1>

        <div className="flex items-center gap-2">
          {/* Workspace info: description, members, created date */}
          <button
            onClick={() => setShowInfo(true)}
            className="p-2.5 text-slate-500 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 cursor-pointer"
            aria-label="Workspace info"
          >
            <Info size={18} />
          </button>

          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-xl hover:opacity-90 cursor-pointer"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>
      </div>

      {/* Search and filters: only useful once there is something to filter */}
      {!loading && tasks.length > 0 && (
        <TaskFilters
          filters={filters}
          onChange={setFilters}
          people={people}
          shown={visibleTasks.length}
          total={tasks.length}
        />
      )}

      {/* 1. Loading */}
      {loading && <p className="mt-8 text-slate-400">Loading...</p>}

      {/* 2. Nothing yet */}
      {!loading && tasks.length === 0 && (
        <div className="mt-8 py-16 text-center border-2 border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-500">No tasks yet.</p>
          <p className="mt-1 text-sm text-slate-400">Click "New Task" to create the first one.</p>
        </div>
      )}

      {/* 3. There are tasks, but none of them match the filters */}
      {!loading && tasks.length > 0 && visibleTasks.length === 0 && (
        <div className="mt-6 py-16 text-center border-2 border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-500">No tasks match these filters.</p>
          <button
            onClick={() => setFilters(noFilters)}
            className="mt-3 px-4 py-2 text-sm font-medium text-sapling bg-darkblue rounded-lg hover:opacity-90 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* 4. The list of cards */}
      {!loading && visibleTasks.length > 0 && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleTasks.map((task) => (
            <Taskcard
              key={task._id}
              task={task}
              onOpen={() => setViewing(task)}
              onEdit={() => setEditing(task)}
              onDelete={() => handleDelete(task)}
            />
          ))}
        </div>
      )}

      {/* ---------- POP-UPS (only one is open at a time) ---------- */}

      {/* Create */}
      {showCreateForm && (
        <TaskForm
          workspaceId={workspaceId}
          onClose={() => setShowCreateForm(false)}
          onSaved={handleCreated}
        />
      )}

      {/* Edit */}
      {editing && (
        <TaskForm
          workspaceId={workspaceId}
          task={editing}
          isOwner={isOwner}
          onClose={() => setEditing(null)}
          onSaved={handleUpdated}
        />
      )}

      {/* Read (view the task's full details) */}
      {viewing && (
        <TaskDetails
          task={viewing}
          onClose={() => setViewing(null)}
          onEdit={() => {
            setEditing(viewing); // open the edit form...
            setViewing(null); // ...and close the details
          }}
          onDelete={() => {
            handleDelete(viewing);
            setViewing(null);
          }}
        />
      )}

      {/* Workspace info (read-only, no edit/delete here) */}
      {showInfo && workspace && (
        <WorkspaceDetails workspace={workspace} onClose={() => setShowInfo(false)} />
      )}
    </div>
  );
}

export default Tasks;
