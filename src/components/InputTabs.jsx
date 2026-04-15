import { useRef } from "react";

const TABS = [
  ["image", "📷  Screenshot"],
  ["url", "🔗  URL"],
  ["figma", "◆  Figma"],
  ["text", "✏️  Tekst"],
];

export default function InputTabs({ tab, setTab, inputs, setInputs, onFile }) {
  const fileRef = useRef(null);

  const setFigmaLink = (i, val) => {
    const updated = [...inputs.figmaLinks];
    updated[i] = val;
    setInputs((p) => ({ ...p, figmaLinks: updated }));
  };

  const addFigmaLink = () =>
    setInputs((p) => ({ ...p, figmaLinks: [...p.figmaLinks, ""] }));

  const removeFigmaLink = (i) => {
    const updated = inputs.figmaLinks.filter((_, idx) => idx !== i);
    setInputs((p) => ({ ...p, figmaLinks: updated.length ? updated : [""] }));
  };

  return (
    <div className="card">
      <div className="tabs">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            className={`tab-btn${tab === key ? " active" : ""}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="tab-body">
        {tab === "image" && (
          <>
            <div
              className={`dropzone${inputs.imageBase64 ? " active" : ""}`}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onFile(e.dataTransfer.files[0]);
              }}
            >
              {inputs.imageBase64 ? (
                <>
                  <div className="dropzone-filename">✓ {inputs.imageName}</div>
                  <div className="dropzone-replace">Klik om te vervangen</div>
                </>
              ) : (
                <>
                  <div className="dropzone-icon">↑</div>
                  <div className="dropzone-hint">
                    Sleep een screenshot hier, of klik om te uploaden
                  </div>
                  <div className="dropzone-formats">PNG · JPG · WebP</div>
                </>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => onFile(e.target.files[0])}
              />
            </div>
            <div className="context-textarea">
              <textarea
                rows={2}
                placeholder="Optioneel: extra context — doelgroep, flows, pijnpunten…"
                value={inputs.text}
                onChange={(e) => setInputs((p) => ({ ...p, text: e.target.value }))}
                className="input-field"
                style={{ resize: "none" }}
              />
            </div>
          </>
        )}

        {tab === "url" && (
          <input
            className="input-field"
            type="text"
            placeholder="https://example.com/pagina"
            value={inputs.url}
            onChange={(e) => setInputs((p) => ({ ...p, url: e.target.value }))}
          />
        )}

        {tab === "figma" && (
          <div>
            {inputs.figmaLinks.map((link, i) => (
              <div key={i} className="figma-link-row">
                <div className="figma-link-input-wrap">
                  <span className="figma-link-index">{i + 1}</span>
                  <input
                    className="input-field figma-link-input"
                    type="text"
                    placeholder="https://figma.com/file/…"
                    value={link}
                    onChange={(e) => setFigmaLink(i, e.target.value)}
                  />
                </div>
                {inputs.figmaLinks.length > 1 && (
                  <button className="btn-icon" onClick={() => removeFigmaLink(i)}>
                    ×
                  </button>
                )}
              </div>
            ))}
            <button className="btn-add" onClick={addFigmaLink}>
              + Figma link toevoegen
            </button>
          </div>
        )}

        {tab === "text" && (
          <textarea
            rows={6}
            placeholder="Beschrijf de pagina, flow of component. Hoe meer detail, hoe specifieker de analyse."
            value={inputs.text}
            onChange={(e) => setInputs((p) => ({ ...p, text: e.target.value }))}
            className="input-field"
          />
        )}
      </div>
    </div>
  );
}
