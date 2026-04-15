import { useState, useRef } from "react";
import { LOADING_STEPS, DEMO_RESULTS } from "./src/constants";
import { generateContent } from "./src/utils/geminiApi";
import { exportJSON, exportMarkdown } from "./src/utils/export";
import Header from "./src/components/Header";
import ApiKeyInput from "./src/components/ApiKeyInput";
import InputTabs from "./src/components/InputTabs";
import AiExpertPrompt from "./src/components/AiExpertPrompt";
import LoadingState from "./src/components/LoadingState";
import AnalysisResults from "./src/components/AnalysisResults";

const INITIAL_INPUTS = {
  text: "",
  url: "",
  figmaLinks: [""],
  imageBase64: null,
  imageType: "",
  imageName: "",
};

export default function UXAnalyzer() {
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("ux_analyzer_apiKey") || ""
  );
  const [tab, setTab] = useState("image");
  const [inputs, setInputs] = useState(INITIAL_INPUTS);
  const [aiReview, setAiReview] = useState("");
  const [aiReviewOpen, setAiReviewOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState([]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(",")[1];
      setInputs((p) => ({
        ...p,
        imageBase64: base64,
        imageType: file.type || "image/png",
        imageName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const validFigmaLinks = inputs.figmaLinks.filter((l) => l.trim());
  const hasInput =
    inputs.imageBase64 ||
    inputs.text.trim() ||
    inputs.url.trim() ||
    validFigmaLinks.length > 0;

  const runAnalysis = async () => {
    setAnalyzing(true);
    setError(null);
    setResults(null);
    setProgress([]);

    if (!apiKey) {
      setError("Vul een geldige Gemini API key in bovenaan, of typ 'demo' voor een voorbeeld-analyse.");
      setAnalyzing(false);
      return;
    }

    abortRef.current = new AbortController();

    let step = 0;
    const interval = setInterval(() => {
      if (step < LOADING_STEPS.length) setProgress((p) => [...p, LOADING_STEPS[step++]]);
      else clearInterval(interval);
    }, 700);

    try {
      if (
        apiKey.toLowerCase() === "demo" ||
        apiKey.toLowerCase() === "test"
      ) {
        await new Promise((r) => setTimeout(r, 3000));
        clearInterval(interval);
        setResults(DEMO_RESULTS);
        return;
      }

      const parts = [];
      if (inputs.imageBase64) {
        parts.push({
          inlineData: { mimeType: inputs.imageType, data: inputs.imageBase64 },
        });
      }

      let ctx = "";
      if (inputs.url) ctx += `URL: ${inputs.url}\n`;
      if (validFigmaLinks.length)
        ctx += `Figma links:\n${validFigmaLinks.map((l, i) => `  ${i + 1}. ${l}`).join("\n")}\n`;
      if (inputs.text) ctx += `Extra context: ${inputs.text}\n`;
      if (aiReview.trim())
        ctx += `\n--- Externe AI expert review ---\n${aiReview.trim()}\n---\n`;

      parts.push({
        text: `Analyseer dit ontwerp als senior UX expert.${ctx ? "\n\n" + ctx : ""}

${aiReview.trim() ? "Er is een externe AI review bijgevoegd als context. Neem deze mee, maar vorm ook je eigen onafhankelijke oordeel." : ""}

Geef een volledige UX audit terug als JSON (geen markdown, geen uitleg, ALLEEN JSON):
{
  "overall_score": <1-10>,
  "summary": "<2-3 zinnen samenvatting>",
  "usability": { "score": <1-10>, "findings": ["...","...","..."], "recommendations": ["...","..."] },
  "visual_hierarchy": { "score": <1-10>, "findings": ["...","...","..."], "recommendations": ["...","..."] },
  "accessibility": { "score": <1-10>, "findings": ["...","...","..."], "recommendations": ["...","..."] },
  "copywriting": { "score": <1-10>, "findings": ["...","...","..."], "recommendations": ["...","..."] },
  "redesign_suggestions": [
    { "priority": "high|medium|low", "title": "...", "description": "...", "category": "usability|visual_hierarchy|accessibility|copywriting" },
    { "priority": "high|medium|low", "title": "...", "description": "...", "category": "usability|visual_hierarchy|accessibility|copywriting" },
    { "priority": "high|medium|low", "title": "...", "description": "...", "category": "usability|visual_hierarchy|accessibility|copywriting" },
    { "priority": "high|medium|low", "title": "...", "description": "...", "category": "usability|visual_hierarchy|accessibility|copywriting" },
    { "priority": "high|medium|low", "title": "...", "description": "...", "category": "usability|visual_hierarchy|accessibility|copywriting" }
  ]
}`,
      });

      clearInterval(interval);
      const data = await generateContent(apiKey, parts, abortRef.current.signal);
      setResults(data);
    } catch (e) {
      clearInterval(interval);
      if (e.name === "AbortError") return;
      console.error(e);
      setError(`Analyse mislukt: ${e.message}`);
    } finally {
      abortRef.current = null;
      setAnalyzing(false);
    }
  };

  const cancelAnalysis = () => {
    abortRef.current?.abort();
  };

  const reset = () => {
    setResults(null);
    setProgress([]);
    setError(null);
    setAiReview("");
    setAiReviewOpen(false);
    setInputs(INITIAL_INPUTS);
  };

  return (
    <div className="app-root">
      <div className="app-wrap">
        <Header />

        {!results && !analyzing && (
          <>
            <ApiKeyInput
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                localStorage.setItem("ux_analyzer_apiKey", e.target.value);
              }}
            />
            <InputTabs
              tab={tab}
              setTab={setTab}
              inputs={inputs}
              setInputs={setInputs}
              onFile={handleFile}
            />
            <AiExpertPrompt
              value={aiReview}
              onChange={(e) => setAiReview(e.target.value)}
              open={aiReviewOpen}
              onToggle={() => setAiReviewOpen((o) => !o)}
            />
            <button className="btn-primary" onClick={runAnalysis} disabled={!hasInput}>
              Analyse starten →
            </button>
            {error && <div className="error-box">{error}</div>}
          </>
        )}

        {analyzing && <LoadingState progress={progress} onCancel={cancelAnalysis} />}

        {results && (
          <AnalysisResults
            results={results}
            onExportMarkdown={() => exportMarkdown(results)}
            onExportJSON={() => exportJSON(results)}
            onReset={reset}
          />
        )}
      </div>
    </div>
  );
}
