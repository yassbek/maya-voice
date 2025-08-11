// config/interviewText.ts
const interviewText = {
    header: {
      title: "Leadership coaching with AI coach",
      subtitle: "Inspired by Maya El Tal: EI, CBT & neuroscience",
      stepBadge: "Step 3 of 3",
    },
    status: {
      live: "● Live",
      offline: "○ Offline",
    },
    intro: {
      connectedTitle: "Coaching in progress",
      connectedDescription:
        "You’re connected to the AI coach. Speak freely — we’ll practice active listening, reframing, and plan concrete steps.",
      disconnectedTitle: "Ready for your coaching",
      disconnectedDescription:
        "Click 'Start coaching' when you are ready.",
    },
    video: {
      youLabel: "Du",
      cameraRequired: "Kamerazugriff erforderlich",
      cameraOff: "Kamera aus",
    },
    aiAgent: {
      name: "AI Coach",
      org: "Maya El Tal",
      label: "Leadership Coach",
    },
    buttons: {
      start: "Start coaching",
      connecting: "Connecting...",
      end: "End coaching",
    },
    errors: {
      noMediaSupport: "Camera/Microphone not supported.",
      permissionRequired: "Camera/Microphone permissions required.",
      startInterviewFailed: "Failed to start coaching session.",
      missingPermissions: "Permissions are required.",
      missingToken: "Directus error: token missing.",
    },
  }
  
  export default interviewText
  