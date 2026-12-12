const DIAGRAM = {
  theme: "dark",
  kicker: "The gap in most DR plans",
  title: "The database failed over. Sign-in didn't.",
  subtitle: "In the last post the database moved to Hyderabad in under 15 minutes. But every request starts with a login, and the user pool was still in Mumbai.",
  watermark: "",
  height: 440,
  groups: [
    { label: "Mumbai · down", x: 330, y: 30, w: 330, h: 380, tone: "bad" },
    { label: "Hyderabad · recovered", x: 860, y: 30, w: 400, h: 380, tone: "good" }
  ],
  nodes: [
    { id: "user", label: "User", sub: "Opens the app", icon: "📱", cat: "client", x: 140, y: 220, w: 200, info: "Needs a token before the app will talk to anything." },
    { id: "cog", label: "Cognito user pool", sub: "Only in Mumbai", icon: "🔐", cat: "security", x: 495, y: 120, w: 270, info: "Single-Region user directory: unavailable when the Region is." },
    { id: "olddb", label: "Database", sub: "Unreachable", icon: "EC2", cat: "compute", x: 495, y: 320, w: 270, info: "Recovered in Hyderabad by DRS." },
    { id: "app", label: "App", sub: "Running in Hyderabad", icon: "⚙️", cat: "compute", x: 1060, y: 120, w: 270, info: "Ready to serve, but can't get a valid user." },
    { id: "db", label: "Recovered DB", sub: "DRS · RPO 2.5 s", icon: "DRS", cat: "storage", x: 1060, y: 320, w: 270, info: "Failed over in 14 m 48 s in the previous post." }
  ],
  edges: [
    { from: "user", to: "cog", label: "sign in ✗", curve: 0 },
    { from: "app", to: "db", label: "", curve: 0 },
    { from: "user", to: "app", label: "no token, no access", dashed: true, curve: 40 }
  ],
  steps: [
    { edge: 0, text: "The user tries to sign in, but the user pool is in the failed Region" },
    { edge: 1, text: "The app and database are healthy in Hyderabad" },
    { edge: 2, text: "Without a token, the recovered stack is useless" }
  ],
  outro: "Your RTO is only as good as the slowest dependency. Identity is usually forgotten."
};
