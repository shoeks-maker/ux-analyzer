import { scoreColor } from "../utils/colors";

export default function ScoreCard({ label, color, accent, data }) {
  return (
    <div className="score-card">
      <div className="score-card-header">
        <span className="score-card-label">{label}</span>
        <span className="score-card-value" style={{ color: scoreColor(data.score) }}>
          {data.score}
        </span>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{ width: `${data.score * 10}%`, background: scoreColor(data.score) }}
        />
      </div>
      <div className="score-findings">
        <div className="score-section-title">Bevindingen</div>
        {data.findings?.map((f, i) => (
          <div key={i} className="finding-item">
            {f}
          </div>
        ))}
      </div>
      <div>
        <div className="score-section-title">Aanbevelingen</div>
        {data.recommendations?.map((r, i) => (
          <div
            key={i}
            className="recommendation-item"
            style={{ color: accent, borderLeft: `3px solid ${color}` }}
          >
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}
