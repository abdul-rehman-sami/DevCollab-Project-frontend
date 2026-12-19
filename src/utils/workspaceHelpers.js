// Small helpers shared by the workspace components

// Turn a date into text, e.g. "12 Dec 2026"
export function formatDate(date) {
  if (!date) return "No due date";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ---------- Task filters ----------
// Used by the Tasks page and its filter bar.

// Nothing filtered: the starting point, and what "Clear" goes back to.
export const noFilters = {
  search: "",
  status: "All",
  priority: "All",
  assignee: "All",
};

// Is anything being filtered right now?
export function isFiltering(filters) {
  return (
    filters.search.trim() !== "" ||
    filters.status !== "All" ||
    filters.priority !== "All" ||
    filters.assignee !== "All"
  );
}

// Does this task pass the filters?
export function matchesFilters(task, filters) {
  // The search box looks in the title and the description
  const words = filters.search.trim().toLowerCase();
  if (words !== "") {
    const text = (task.title + " " + (task.description || "")).toLowerCase();
    if (!text.includes(words)) return false;
  }

  if (filters.status !== "All" && task.status !== filters.status) return false;
  if (filters.priority !== "All" && task.priority !== filters.priority) return false;

  if (filters.assignee !== "All") {
    // "none" is the "Not assigned" option
    const personId = task.assignedTo ? task.assignedTo._id : "none";
    if (personId !== filters.assignee) return false;
  }

  return true;
}
