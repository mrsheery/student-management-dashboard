export function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
}

export function formatDate(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}

export function makeId(prefix) {
  return `${prefix}-${Date.now().toString().slice(-6)}`;
}

export function getCourseName(courseId, courses) {
  return courses.find((course) => course.id === courseId)?.name || "Unassigned";
}

export function isSameDay(dateA, dateB) {
  return dateA === dateB;
}
