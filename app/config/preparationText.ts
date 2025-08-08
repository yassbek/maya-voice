// config/preparationText.ts

export type IconKey = "Cog" | "Users" | "Target" | "Lightbulb" | "Info" | "CheckCircle" | "ArrowRight";

export type ReadinessArea = {
  icon: IconKey;
  title: string;
  description: string;
  topics: string[];
};

const preparationText = {
  header: {
    title: "Interview-Vorbereitung",
    subtitle: "Mach dich bereit für dein KI-Interview",
    stepBadge: "Schritt 2 von 4",
    logoAlt: "Impact Factory Logo",
  },

  introCard: {
    title: "Über das Interview",
    description: "Unser KI-Interviewer bewertet dein Startup in drei Kernbereichen.",
    infoBox: {
      title: "Format des Interviews",
      bullets: [
        "Dauer: 15-20 Minuten",
        "Format: Videogespräch mit einem KI-Agenten",
        "Sprache: Deutsch oder Englisch (deine Wahl)",
        "Aufzeichnung: Das Gespräch wird zur Auswertung aufgezeichnet",
      ],
    },
  },

  areasTitle: "Worüber wir sprechen",
  areas: <ReadinessArea[]>[
    {
      icon: "Cog",
      title: "Technologie-Reife",
      description: "Eure Produktentwicklung und technische Reife",
      topics: [
        "Aktueller Entwicklungsstand (MVP, Prototyp, marktreif)",
        "Technische Hürden und wie ihr sie gemeistert habt",
        "Skalierbarkeit eurer technischen Lösung",
        "Geistiges Eigentum und Patente",
      ],
    },
    {
      icon: "Users",
      title: "Team & Organisation",
      description: "Eure Teamzusammensetzung und Organisationsstruktur",
      topics: [
        "Teamaufstellung und Kernkompetenzen",
        "Bisherige Erfahrung und Erfolge",
        "Rollenverteilung und wie ihr Entscheidungen trefft",
        "Unternehmenskultur und gemeinsame Werte",
      ],
    },
    {
      icon: "Target",
      title: "Impact-Reife",
      description: "Eure sozialen und ökologischen Wirkungsziele",
      topics: [
        "Klare Impact-Mission und Wirkungslogik (Theory of Change)",
        "Zielgruppen und Validierung des Problems",
        "Wirkungsmessung und KPIs",
        "Bezug zu den UN SDGs oder ähnlichen Rahmenwerken",
      ],
    },
  ],

  checklistCard: {
    title: "Vorbereitungs-Checkliste",
    description: "Geh diese Punkte durch, um sicherzustellen, dass du startklar bist.",
    items: [
      "Ich habe unsere Mission und Wirkungsziele verinnerlicht",
      "Ich kann unseren aktuellen Entwicklungsstand klar erklären",
      "Ich kenne die Stärken und Schwächen unseres Teams",
      "Ich habe über unseren Zielmarkt und unsere Zielgruppen nachgedacht",
      "Ich kann unser Geschäftsmodell und unsere Einnahmequellen besprechen",
      "Ich habe mir unsere Wettbewerbsvorteile überlegt",
      "Ich bin bereit, über gemeisterte Herausforderungen zu sprechen",
    ],
    readyBanner: {
      title: "Du bist startklar!",
      description: "Alle Punkte der Checkliste sind erledigt. Du kannst jetzt dein Interview starten.",
    },
  },

  buttons: {
    start: "Interview starten",
    back: "Zurück zur Übersicht",
  },

  // optionale CSS-Utility-Strings oder Label-Texte könntest du hier auch zentralisieren
};

export default preparationText;
