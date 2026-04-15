import { priorityColor, priorityLabel } from "../utils/colors";

export default function RedesignSuggestions({ suggestions }) {
  if (!suggestions?.length) return null;

  return (
    <div className="sug-card">
      <div className="section-eyebrow">Redesign Suggesties</div>
      {suggestions.map((sg, i) => (
        <div key={i} className="sug-item">
          <span
            className="sug-priority-badge"
            style={{
              background: priorityColor(sg.priority) + "18",
              color: priorityColor(sg.priority),
            }}
          >
            {priorityLabel(sg.priority)}
          </span>
          <div>
            <div className="sug-title">{sg.title}</div>
            <div className="sug-description">{sg.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
