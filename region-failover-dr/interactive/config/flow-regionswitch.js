const DIAGRAM = {
  theme: "dark",
  kicker: "The option I picked",
  title: "ARC Region switch: the runbook that runs itself",
  subtitle: "One person starts it, one person approves it, ARC does every step in order and records the time of each.",
  watermark: "",
  height: 340,
  groups: [{ label: "Plan: fail over to Hyderabad (runs in Hyderabad)", x: 255, y: 60, w: 1030, h: 220, tone: "good" }],
  nodes: [
    { id: "oncall", label: "On-call", sub: "starts the plan", icon: "🧑‍💻", cat: "client", x: 115, y: 180, w: 210, info: "Starts the plan after the alarm. One CLI call or one console click." },
    { id: "approve", label: "Approve", sub: "Approval block", icon: "✅", cat: "security", x: 375, y: 180, w: 210, info: "A named approver role must approve. Nothing moves before that." },
    { id: "launch", label: "Launch DRS", sub: "Lambda · 5 s", icon: "λ", cat: "compute", x: 635, y: 180, w: 210, info: "There is no native DRS block, so a 20-line Lambda calls drs:StartRecovery." },
    { id: "wait", label: "Wait for DB", sub: "Lambda · 7 m 40 s", icon: "λ", cat: "compute", x: 895, y: 180, w: 210, info: "A Lambda in the DR VPC tries port 5432. It fails until the DB answers, and ARC retries every minute." },
    { id: "dns", label: "Switch DNS", sub: "Route 53 · 2 m", icon: "R53", cat: "network", x: 1160, y: 180, w: 210, info: "Flips health checks that ARC created for the record. Clients moved 48 s in; the remaining time is ARC confirming consistency." }
  ],
  edges: [
    { from: "oncall", to: "approve", label: "start", curve: 0 },
    { from: "approve", to: "launch", label: "", curve: 0 },
    { from: "launch", to: "wait", label: "", curve: 0 },
    { from: "wait", to: "dns", label: "", curve: 0 }
  ],
  steps: [
    { edge: 0, text: "Alarm fires, on-call starts the plan" },
    { edge: 1, text: "The approver approves. This is the only human gate" },
    { edge: 2, text: "Lambda starts the DRS recovery" },
    { edge: 3, text: "ARC retries the health Lambda until the database answers" }
  ],
  outro: "Every step is timed and kept in the plan's execution history."
};
