import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  ListTodo,
  Timer,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";
import { formatDate } from "../utils/workspaceHelpers";
import { StatusBadge } from "../components/Badges";

// One of the 4 boxes at the top, e.g.  [icon]  5
//                                      Workspaces
function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between">
        <span className="p-2.5 text-darkblue bg-sapling/40 rounded-xl">
          <Icon size={20} />
        </span>
        <p className="text-3xl font-bold text-darkblue">{value}</p>
      </div>
      <p className="mt-3 text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}

// The sidebar and top bar come from DashboardLayout,
// so this file only has what is inside the page.
// Home: a short summary of the user's workspaces and tasks.
function Home() {
  const navigate = useNavigate();

  // Everything the page shows
  const [workspaces, setWorkspaces] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load the workspaces, then the tasks of each one
  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("/api/workspaces");
        const data = await response.json();
        const list = response.ok ? data.workspaces : [];

        setWorkspaces(list);

        // Tasks are saved per workspace, so ask for each workspace's tasks
        // and put them all together in one list. Every task remembers the
        // workspace it came from, so we can show its name.
        const lists = await Promise.all(
          list.map(async (workspace) => {
            const tasksResponse = await fetch("/api/tasks?workspaceId=" + workspace._id);
            const tasksData = await tasksResponse.json();
            const workspaceTasks = tasksResponse.ok ? tasksData.tasks : [];

            return workspaceTasks.map((task) => ({ ...task, workspace }));
          })
        );

        setTasks(lists.flat());
      } catch {
        // Backend not reachable: just show empty boxes
      }

      setLoading(false);
    }

    loadData();
  }, []);

  // How many tasks are in one status, e.g. countByStatus("Done")
  function countByStatus(status) {
    return tasks.filter((task) => task.status === status).length;
  }

  // The 5 unfinished tasks with the nearest due date
  const dueSoon = tasks
    .filter((task) => task.status !== "Done" && task.dueDate)
    .sort((taskA, taskB) => new Date(taskA.dueDate) - new Date(taskB.dueDate))
    .slice(0, 5);

  // Today, e.g. "Friday, 19 December 2026"
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6">
      {/* ---------- WELCOME BANNER ---------- */}
      <div className="p-6 sm:p-8 bg-darkblue rounded-2xl">
        <p className="text-sm text-sapling/70">{today}</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-sapling">
          Your work at a glance
        </h1>
        <p className="mt-2 max-w-md text-sm text-white/60">
          Here is what is happening across your workspaces.
        </p>
      </div>

      {/* ---------- THE 4 NUMBERS ---------- */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Briefcase} label="Workspaces" value={workspaces.length} />
        <StatCard icon={ListTodo} label="To Do" value={countByStatus("To Do")} />
        <StatCard icon={Timer} label="In Progress" value={countByStatus("In Progress")} />
        <StatCard icon={CheckCircle2} label="Done" value={countByStatus("Done")} />
      </div>

      {/* ---------- DUE SOON ---------- */}
      {/* The unfinished tasks with the nearest deadline */}
      <div className="p-5 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <h2 className="text-lg font-semibold text-darkblue">Due soon</h2>

        {loading && <p className="mt-6 text-sm text-slate-400">Loading...</p>}

        {!loading && dueSoon.length === 0 && (
          <p className="mt-6 text-sm text-slate-400">
            Nothing with a due date. You are all caught up.
          </p>
        )}

        <div className="mt-4 divide-y divide-slate-100">
          {dueSoon.map((task) => (
            <button
              key={task._id}
              onClick={() => navigate("/workspace/" + task.workspace._id + "/tasks")}
              className="flex items-center justify-between gap-4 w-full py-3 text-left hover:bg-slate-50 cursor-pointer"
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-darkblue truncate">
                  {task.title}
                </span>
                <span className="block mt-0.5 text-xs text-slate-400 truncate">
                  {task.workspace.title}
                </span>
              </span>

              <span className="shrink-0 text-right">
                <StatusBadge status={task.status} />
                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                  <CalendarDays size={13} />
                  {formatDate(task.dueDate)}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
