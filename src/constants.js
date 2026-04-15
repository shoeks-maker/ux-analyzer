export const SKILL_SETS = [
  { key: "usability", label: "Usability & Flows", color: "#60A5FA", accent: "#2563EB" },
  { key: "visual_hierarchy", label: "Visual Hierarchy", color: "#A78BFA", accent: "#7C3AED" },
  { key: "accessibility", label: "Accessibility", color: "#34D399", accent: "#059669" },
  { key: "copywriting", label: "Copywriting & Microcopy", color: "#FBBF24", accent: "#D97706" },
];

export const LOADING_STEPS = [
  "Usability & Flows analyseren…",
  "Visual Hierarchy beoordelen…",
  "Accessibility checken…",
  "Copywriting evalueren…",
  "Rapport samenstellen…",
];

export const DEMO_RESULTS = {
  overall_score: 7,
  summary:
    "Dit is een voorbeeldanalyse (demo-modus). Het ontwerp toont een duidelijke structuur, maar er is ruimte voor verbetering op het gebied van toegankelijkheid en call-to-action (CTA) hiërarchie.",
  usability: {
    score: 8,
    findings: ["Navigatie is logisch gegroepeerd.", "De zoekfunctie is goed vindbaar."],
    recommendations: [
      "Maak het afrekenproces een stap korter door adres en betaling te combineren.",
      "Voeg 'breadcrumbs' toe voor diepere pagina's.",
    ],
  },
  visual_hierarchy: {
    score: 6,
    findings: [
      "De primaire knop valt niet genoeg op ten opzichte van secundaire acties.",
      "Koppen hebben onvoldoende contrastverschil.",
    ],
    recommendations: [
      "Vergroot de CTA knop en geef deze een meer contrasterende kleur.",
      "Vergroot het font-weight van koppen.",
    ],
  },
  accessibility: {
    score: 5,
    findings: [
      "Grijze tekst op witte achtergrond voldoet niet aan WCAG AA contrast.",
      "Formuliervelden missen gekoppelde labels.",
    ],
    recommendations: [
      "Verdonker de tekstkleur van lichte tekst naar minimaal #4B5563.",
      "Voeg duidelijke labels toe aan alle inputvelden.",
    ],
  },
  copywriting: {
    score: 8,
    findings: ["Teksten zijn kort en bondig.", "Tone of voice is vriendelijk."],
    recommendations: [
      "Maak foutmeldingen actiever (bijv. 'Vul je e-mailadres in' i.p.v. 'Foutieve invoer').",
    ],
  },
  redesign_suggestions: [
    {
      priority: "high",
      title: "Contrast verbeteren",
      description:
        "Pas de kleuren van tekst en knoppen aan om te voldoen aan toegankelijkheidseisen.",
      category: "accessibility",
    },
    {
      priority: "medium",
      title: "Primaire actie benadrukken",
      description: "Maak de belangrijkste knop op het scherm visueel dominanter.",
      category: "visual_hierarchy",
    },
  ],
};
