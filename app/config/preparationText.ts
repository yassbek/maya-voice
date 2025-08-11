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
    title: "Coaching preparation",
    subtitle: "Find focus. Ensure tech readiness.",
    stepBadge: "Step 2 of 3",
    logoAlt: "Maya El Tal Coaching Logo",
  },

  introCard: {
    title: "About the coaching session",
    description: "Three phases combining EI, CBT, and neuroscience insights.",
    infoBox: {
      title: "Flow",
      bullets: [
        "Duration: 30–45 minutes",
        "Format: Video call with AI coach",
        "Languages: English or German",
        "Optional: recording for analysis",
      ],
    },
  },

  areasTitle: "Focus areas",
  areas: <ReadinessArea[]>[
    {
      icon: "Cog",
      title: "Self-awareness & patterns",
      description: "Recognize triggers, beliefs, and inner dialogue",
      topics: [
        "Emotional triggers and stress responses",
        "Cognitive biases and reframing",
        "Attention control and self-management",
        "Micro-experiments for behavior change",
      ],
    },
    {
      icon: "Users",
      title: "Communication & feedback",
      description: "Active listening and clear, respectful language",
      topics: [
        "Paraphrasing and empathic validation",
        "Constructive feedback & difficult conversations",
        "Psychological safety in teams",
        "Avoiding cross-cultural misunderstandings",
      ],
    },
    {
      icon: "Target",
      title: "Goals & execution",
      description: "Solution-focus and mini action plans",
      topics: [
        "SMART goals and next steps",
        "Make progress visible & celebrate wins",
        "Rituals: check-ins, recognition, learning loops",
        "Strengthen team alignment and ownership",
      ],
    },
  ],

  checklistCard: {
    title: "Preparation checklist",
    description: "Quick self-check for an effective session.",
    items: [
      "I have a concrete change goal in mind",
      "I’m open to feedback and experiments",
      "I can describe a difficult conversation scenario",
      "I have notes ready for action steps",
      "Camera and microphone work",
    ],
    readyBanner: {
      title: "You’re ready!",
      description: "Everything checked – start your coaching session.",
    },
  },

  buttons: {
    start: "Start coaching",
    back: "Back to overview",
  },

  // optionale CSS-Utility-Strings oder Label-Texte könntest du hier auch zentralisieren
};

export default preparationText;
