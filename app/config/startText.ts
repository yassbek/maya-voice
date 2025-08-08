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
    logoAlt: "Impact Factory Logo",
    title: "Impact Factory",
    subtitle: "Bewerbungsprozess für den Accelerator",
  },

  welcomeCard: {
    title: "Willkommen beim Bewerbungsprozess der Impact Factory",
    description:
      "Vielen Dank für Ihr Interesse an unserem Accelerator-Programm.",
    paragraph:
      "Unser Bewerbungsprozess ist darauf ausgelegt, die Reife Ihres Startups in drei Schlüsseldimensionen zu verstehen: Technologie, Team & Organisation und Impact. Der nächste Schritt ist ein KI-gestütztes Gespräch, das die Reife und das Potenzial Ihres Startups bewerten wird.",
    infoBox: {
      title: "Was Sie erwartet:",
      bullets: [
        "15-20-minütiges Gespräch mit unserem KI-Interviewer",
        "Fragen zu Ihrem Team, Ihrer Technologie und Ihren Impact-Zielen",
        "Ein natürliches Gespräch – Sie müssen keine spezifischen Antworten vorbereiten",
        "Technische Voraussetzungen: funktionierende Kamera und Mikrofon",
      ],
    },
  },

  stepsCard: {
    title: "Bewerbungsfortschritt",
    description: "Verfolgen Sie Ihren Fortschritt im Bewerbungsprozess",
    steps: <Step[]>[
      {
        id: 1,
        title: "Typeform-Umfrage",
        description: "Grundlegende Informationen und Firmendetails",
        status: "completed",
        icon: "CheckCircle",
      },
      {
        id: 2,
        title: "Interview-Vorbereitung",
        description: "Richtlinien prüfen und auf Ihr Gespräch vorbereiten",
        status: "current",
        icon: "User",
      },
      {
        id: 3,
        title: "Voice-Agent-Interview",
        description: "KI-gestütztes Gespräch über Ihr Startup",
        status: "pending",
        icon: "MessageSquare",
      },
      {
        id: 4,
        title: "Einreichung abgeschlossen",
        description: "Überprüfung und Bestätigung",
        status: "pending",
        icon: "CheckCircle",
      },
    ],
  },

  techCheckCard: {
    title: "Technische Voraussetzungen",
    description: "Bitte stellen Sie sicher, dass Ihr Gerät diese Anforderungen erfüllt",
    camera: {
      title: "Kamerazugriff",
      note: "Erforderlich",
    },
    mic: {
      title: "Mikrofonzugriff",
      note: "Erforderlich",
    },
    hint: "Hinweis: Sie werden aufgefordert, den Zugriff zu erlauben, wenn Sie das Interview starten.",
  },

  buttons: {
    continue: "Weiter zur Vorbereitung",
    help: "Benötigen Sie Hilfe?",
    helpEmail: "support@impactfactory.de",
  },
};

export default startText;
