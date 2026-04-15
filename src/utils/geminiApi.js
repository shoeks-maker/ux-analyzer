const buildRequestBody = (modelName, parts) => {
  const isLegacy =
    modelName.endsWith("models/gemini-pro") ||
    modelName.endsWith("gemini-1.0-pro");

  if (isLegacy) {
    return {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "SYSTEM INSTRUCTION: Je bent een senior UX expert met 15+ jaar ervaring. Reageer UITSLUITEND met valid JSON, geen markdown.\n\n",
            },
            ...parts,
          ],
        },
      ],
    };
  }

  return {
    systemInstruction: {
      parts: [
        {
          text: "Je bent een senior UX expert met 15+ jaar ervaring. Als er een externe AI review is bijgevoegd gebruik je die als aanvullende context maar vorm je ook je eigen oordeel. Reageer UITSLUITEND met valid JSON.",
        },
      ],
    },
    generationConfig: { responseMimeType: "application/json" },
    contents: [{ role: "user", parts }],
  };
};

const fetchCandidateModels = async (apiKey, signal) => {
  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey.trim()}`,
    { signal }
  );
  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Kan modellen niet ophalen: ${resp.status} - ${errText}`);
  }

  const data = await resp.json();
  const available =
    data.models?.filter((m) =>
      m.supportedGenerationMethods?.includes("generateContent")
    ) || [];

  if (available.length === 0) return ["models/gemini-1.5-flash"];

  const flash = available.filter(
    (m) =>
      m.name.includes("-flash") &&
      !m.name.includes("vision") &&
      !m.name.includes("-tts")
  );
  const pro = available.filter(
    (m) =>
      m.name.includes("-pro") &&
      !m.name.includes("vision") &&
      !m.name.includes("-tts")
  );
  const rest = available.filter(
    (m) =>
      !m.name.includes("-flash") &&
      !m.name.includes("-pro") &&
      !m.name.includes("-tts")
  );

  return [...flash, ...pro, ...rest].map((m) => m.name);
};

export const generateContent = async (apiKey, parts, signal) => {
  const candidates = await fetchCandidateModels(apiKey, signal);

  let response = null;
  let lastError = null;

  for (const modelName of candidates) {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${apiKey.trim()}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRequestBody(modelName, parts)),
        signal,
      }
    );

    if (resp.status === 503 || resp.status === 429) {
      lastError = `Model ${modelName} niet beschikbaar (${resp.status}), probeer volgend model…`;
      continue;
    }

    response = resp;
    break;
  }

  if (!response)
    throw new Error(
      lastError ||
        "Alle modellen zijn tijdelijk niet beschikbaar. Probeer het later opnieuw."
    );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`API Fout: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};
