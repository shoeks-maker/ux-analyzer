export const scoreColor = (s) =>
  s >= 8 ? "#34D399" : s >= 6 ? "#FBBF24" : "#F87171";

export const priorityColor = (p) =>
  ({ high: "#F87171", medium: "#FBBF24", low: "#34D399" }[p] || "#9CA3AF");

export const priorityLabel = (p) =>
  ({ high: "Hoog", medium: "Middel", low: "Laag" }[p] || p);
