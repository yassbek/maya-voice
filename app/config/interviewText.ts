// config/interviewText.ts
const interviewText = {
    header: {
      title: "KI-gestütztes Interview",
      subtitle: "Readiness Assessment",
      stepBadge: "Schritt 3 von 4",
    },
    status: {
      live: "● Live",
      offline: "○ Offline",
    },
    intro: {
      connectedTitle: "Interview läuft",
      connectedDescription:
        "Du bist jetzt mit unserem KI-Interviewer verbunden. Sprich natürlich und beantworte die Fragen.",
      disconnectedTitle: "Bereit für dein Interview",
      disconnectedDescription:
        "Klicke auf 'Interview starten', wenn du bereit für das Gespräch mit unserem KI-Interviewer bist.",
    },
    video: {
      youLabel: "Du",
      cameraRequired: "Kamerazugriff erforderlich",
      cameraOff: "Kamera aus",
    },
    aiAgent: {
      name: "KI Interviewer",
      org: "Impact Factory",
      label: "KI Agent",
    },
    buttons: {
      start: "Interview starten",
      connecting: "Verbinde...",
      end: "Interview beenden",
    },
    errors: {
      noMediaSupport: "Kamera/Mikrofon wird nicht unterstützt.",
      permissionRequired: "Kamera-/Mikrofonberechtigungen erforderlich.",
      startInterviewFailed: "Interview konnte nicht gestartet werden.",
      missingPermissions: "Berechtigungen sind erforderlich.",
      missingToken: "Directus Fehler: Token fehlt.",
    },
  }
  
  export default interviewText
  