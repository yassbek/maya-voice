// config/completionText.ts

export type IconKey = "Clock" | "Mail" | "CheckCircle" | "Calendar";
export type NextStep = {
  icon: IconKey;
  title: string;
  description: string;
  timeframe: string;
};

const completionText = {
  header: {
    logoAlt: "Impact Factory Logo",
    title: "Bewerbung Abgeschlossen",
    subtitle: "Vielen Dank für deine Einreichung",
    stepBadge: "Schritt 4 von 4 - Abgeschlossen",
  },

  success: {
    title: "Erfolgreich eingereicht!",
    description:
      "Deine Bewerbung für den Impact Factory Accelerator wurde erfolgreich übermittelt. Unser Team wird dein Interview prüfen und sich bald bei dir melden.",
    animationDelayMs: 300, // wann die Success-Animation einspringt
  },

  nextStepsCard: {
    title: "Wie geht es weiter?",
    description: "Das kannst du in den nächsten Wochen erwarten.",
    steps: <NextStep[]>[
      {
        icon: "Clock",
        title: "Prüfung der Bewerbung",
        description: "Unser Team prüft dein Interview und deine Unterlagen.",
        timeframe: "3-5 Werktage",
      },
      {
        icon: "Mail",
        title: "Erstes Feedback",
        description: "Du erhältst eine erste Rückmeldung zu deinem Readiness Assessment.",
        timeframe: "ca. 1 Woche",
      },
      {
        icon: "CheckCircle",
        title: "Entscheidung",
        description: "Finale Entscheidung über die Aufnahme in den Accelerator.",
        timeframe: "ca. 2 Wochen",
      },
      {
        icon: "Calendar",
        title: "Programmstart",
        description: "Bei einer Zusage beginnt deine Reise im Accelerator.",
        timeframe: "Nächster Jahrgang",
      },
    ],
  },

  summaryCard: {
    title: "Interview-Zusammenfassung",
    description: "Dein Gespräch wurde aufgezeichnet und wird nun analysiert.",
    sections: {
      tech: { title: "Technologie-Reife" },
      team: { title: "Team & Organisation" },
      impact: { title: "Impact-Reife" },
    },
  },

  buttons: {
    dashboard: "Zurück zum Dashboard",
    contact: "Kontakt aufnehmen",
  },

  contact: {
    email: "applications@impactfactory.de",
  },

  footer: {
    prefix: "Bewerbung eingereicht am",
    locale: "de-DE",
    // Optional: DateTimeFormat-Options – passe gern an
    dateFormat: <Intl.DateTimeFormatOptions>{
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  },

  widget: {
    enabled: true,
    scriptId: "elevenlabs-convai-script",
    scriptSrc: "https://unpkg.com/@elevenlabs/convai-widget-embed",
    widgetContainerId: "elevenlabs-convai-widget-container",
    agentId: "UJcaKStMEPpXpzy9Uj5d", // hier zentral ändern
  },
};

export default completionText;
