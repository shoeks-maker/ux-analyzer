import { SKILL_SETS } from "../constants";
import { priorityLabel } from "./colors";

const downloadBlob = (content, type, filename) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportJSON = (results) => {
  const date = new Date().toISOString().slice(0, 10);
  downloadBlob(
    JSON.stringify(results, null, 2),
    "application/json",
    `ux-analyse-${date}.json`
  );
};

export const exportMarkdown = (results) => {
  const date = new Date().toLocaleDateString("nl-NL");
  const lines = [
    `# UX Analyse Rapport`,
    `_Gegenereerd op ${date}_`,
    ``,
    `## Overall Score: ${results.overall_score}/10`,
    ``,
    results.summary,
    ``,
  ];

  SKILL_SETS.forEach(({ key, label }) => {
    const cat = results[key];
    if (!cat) return;
    lines.push(`## ${label} — ${cat.score}/10`, ``);
    lines.push(`### Bevindingen`);
    cat.findings?.forEach((f) => lines.push(`- ${f}`));
    lines.push(``);
    lines.push(`### Aanbevelingen`);
    cat.recommendations?.forEach((r) => lines.push(`- ${r}`));
    lines.push(``);
  });

  if (results.redesign_suggestions?.length > 0) {
    lines.push(`## Redesign Suggesties`, ``);
    results.redesign_suggestions.forEach((sg) => {
      lines.push(
        `### [${priorityLabel(sg.priority).toUpperCase()}] ${sg.title}`
      );
      lines.push(`_Categorie: ${sg.category}_`, ``);
      lines.push(sg.description, ``);
    });
  }

  const dateSlug = new Date().toISOString().slice(0, 10);
  downloadBlob(lines.join("\n"), "text/markdown", `ux-analyse-${dateSlug}.md`);
};
