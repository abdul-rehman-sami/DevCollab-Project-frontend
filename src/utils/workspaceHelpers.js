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
