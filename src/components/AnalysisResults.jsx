import { SKILL_SETS } from "../constants";
import { scoreColor } from "../utils/colors";
import ScoreCard from "./ScoreCard";
import RedesignSuggestions from "./RedesignSuggestions";

export default function AnalysisResults({ results, onExportMarkdown, onExportJSON, onReset }) {
  return (
    <div className="results-wrap">
      <div className="overall-card">
        <div className="overall-score-col">
          <div
            className="overall-score-value"
            style={{ color: scoreColor(results.overall_score) }}
          >
            {results.overall_score}
          </div>
          <div className="overall-score-label">Overall</div>
        </div>
        <div className="overall-content">
          <div className="section-eyebrow">Samenvatting</div>
          <p className="summary-text">{results.summary}</p>
        </div>
      </div>

      <div className="score-grid">
        {SKILL_SETS.map(({ key, label, color, accent }) => {
          const cat = results[key];
          if (!cat) return null;
          return (
            <ScoreCard key={key} label={label} color={color} accent={accent} data={cat} />
          );
        })}
      </div>

      <RedesignSuggestions suggestions={results.redesign_suggestions} />

      <div className="export-row">
        <button className="btn-ghost" onClick={onExportMarkdown}>
          ↓ Rapport (.md)
        </button>
        <button className="btn-ghost" onClick={onExportJSON}>
          ↓ JSON
        </button>
      </div>
      <button className="btn-ghost" onClick={onReset}>
        ← Nieuwe analyse
      </button>
    </div>
  );
}
