const EXAMPLE_PROMPT =
  "Je bent een Senior UX Researcher met 10 jaar ervaring in E-commerce en [Branche]. Analyseer het design op basis van de 10 Nielsen Heuristics. Focus specifiek op 'Match between system and the real world' en 'Error prevention'.";

export default function AiExpertPrompt({ value, onChange, open, onToggle }) {
  return (
    <div className="ai-expert-wrap">
      <div
        className={`ai-expert-toggle${open ? " open" : ""}`}
        onClick={onToggle}
      >
        <div className="ai-expert-toggle-left">
          <span style={{ fontSize: 16 }}>💬</span>
          <span className={`ai-expert-label${value.trim() ? " has-content" : ""}`}>
            AI Expert Prompt meegeven
          </span>
          {value.trim() && (
            <span className="ai-expert-active-badge">Actief</span>
          )}
        </div>
        <div className="ai-expert-toggle-right">
          {!open && (
            <span className="ai-expert-hint">Specifieke instructies voor de AI</span>
          )}
          <span className={`ai-expert-chevron${open ? " open" : ""}`}>▾</span>
        </div>
      </div>

      {open && (
        <div className="ai-expert-body">
          <p className="ai-expert-description">
            Geef het model een specifieke rol, achtergrond of doel mee. De AI neemt deze
            instructies mee bij het vormen van het oordeel.
          </p>
          <textarea
            rows={7}
            placeholder="Typ hier de specifieke rol en instructies voor de AI..."
            value={value}
            onChange={onChange}
            className="input-field"
            style={{ resize: "vertical", background: "#ffffff", marginBottom: 0 }}
          />
          {!value.trim() && (
            <button
              className="btn-add btn-example"
              onClick={() => onChange({ target: { value: EXAMPLE_PROMPT } })}
            >
              Voorbeeld prompt invullen
            </button>
          )}
        </div>
      )}
    </div>
  );
}
