export default function LoadingState({ progress, onCancel }) {
  return (
    <div className="card loading-card">
      <div className="loading-spinner">◌</div>
      <div className="loading-title">De AI is aan het analyseren…</div>
      <div className="loading-steps">
        {progress.map((step, i) => (
          <div
            key={i}
            className={`loading-step${i === progress.length - 1 ? " current" : ""}`}
          >
            <span className="loading-step-icon">
              {i === progress.length - 1 ? "▶" : "✓"}
            </span>
            {step}
          </div>
        ))}
      </div>
      <button className="btn-cancel" onClick={onCancel}>
        Annuleren
      </button>
    </div>
  );
}
