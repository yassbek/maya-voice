// config/startText.ts

export type StepStatus = "completed" | "current" | "pending";
export type IconKey = "CheckCircle" | "Clock" | "User" | "MessageSquare";

export type Step = {
  id: number;
  title: string;
  description: string;
  status: StepStatus;
  icon: IconKey;
};

const startText = {
  header: {
    logoAlt: "Maya El Tal Coaching Logo",
    title: "Leadership Coaching with Maya El Tal",
    subtitle: "Neuroscience- and CBT-informed coaching session",
  },

  welcomeCard: {
    title: "Welcome to the leadership coaching session",
    description:
      "Designed for managers navigating change and team challenges.",
    paragraph:
      "The session follows three phases: Exploration & Introspection, Practice & Cognitive Reframing, and Action Planning & Commitment. The AI coach is inspired by Maya El Tal’s methodology: active listening, responsibility, and concrete implementation.",
    infoBox: {
      title: "What to expect:",
      bullets: [
        "Duration: 30–45 minutes",
        "Focus: Emotional Intelligence, Communication, Reframing (CBT)",
        "Role-play for feedback, conflict resolution, motivation",
        "Outcome: specific next steps and a mini action plan",
      ],
    },
  },

  stepsCard: {
    title: "Your progress",
    description: "How the session works",
    steps: <Step[]>[
      {
        id: 1,
        title: "Prepare",
        description: "Tech check and focus",
        status: "completed",
        icon: "CheckCircle",
      },
      {
        id: 2,
        title: "Coaching session",
        description: "Phases: Exploration → Practice → Action plan",
        status: "current",
        icon: "User",
      },
      {
        id: 3,
        title: "Reflection report",
        description: "Get scores, recommendations, and an action plan",
        status: "pending",
        icon: "MessageSquare",
      },
    ],
  },

  techCheckCard: {
    title: "Technical requirements",
    description: "Make sure your device meets these requirements",
    camera: {
      title: "Camera access",
      note: "Required",
    },
    mic: {
      title: "Microphone access",
      note: "Required",
    },
    hint: "You will be prompted to grant access when you start.",
  },

  buttons: {
    continue: "Continue to preparation",
    help: "Need help?",
    helpEmail: "support@mayaeltal.org",
  },
};

export default startText;
