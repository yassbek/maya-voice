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
    logoAlt: "Maya El Tal Coaching Logo",
    title: "Coaching completed",
    subtitle: "Thank you for participating",
    stepBadge: "Completed",
  },

  success: {
    title: "Well done!",
    description:
      "Your coaching session is complete. You will now receive a report with scores, 3 recommendations, and an action plan.",
    animationDelayMs: 300,
  },

  nextStepsCard: {
    title: "What’s next?",
    description: "Apply the session insights in your daily work.",
    steps: <NextStep[]>[
      {
        icon: "Clock",
        title: "Schedule reflection",
        description: "Block 10 minutes to reflect on your session.",
        timeframe: "Today",
      },
      {
        icon: "Mail",
        title: "Receive report",
        description: "Get scores, recommendations, and your action plan.",
        timeframe: "A few minutes",
      },
      {
        icon: "CheckCircle",
        title: "Start micro-experiments",
        description: "Run 1–2 small behavior experiments with your team.",
        timeframe: "This week",
      },
      {
        icon: "Calendar",
        title: "Set up check-ins",
        description: "Establish 15-minute team check-ins for learning loops.",
        timeframe: "From next week",
      },
    ],
  },

  summaryCard: {
    title: "Coaching summary",
    description: "Your conversation is being analyzed. You’ll receive scores and an action plan.",
    sections: {
      tech: { title: "Self-awareness" },
      team: { title: "Communication & feedback" },
      impact: { title: "Goals & execution" },
    },
  },

  buttons: {
    dashboard: "Back to home",
    contact: "Contact",
  },

  contact: {
    email: "support@mayaeltal.org",
  },

  footer: {
    prefix: "Session completed on",
    locale: "en-US",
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
    agentId: "UJcaKStMEPpXpzy9Uj5d",
  },
};

export default completionText;
