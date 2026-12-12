const DIAGRAM = {
  theme: "dark",
  kicker: "Option B · automatic launch",
  title: "Launch only when two signals agree",
  subtitle: "One alarm is never enough to start a recovery. The Lambda checks a second, independent signal and a lock first.",
  watermark: "",
  height: 470,
  groups: [{ label: "Runs in Hyderabad", x: 320, y: 30, w: 960, h: 420, tone: "good" }],
  nodes: [
    { id: "s1", label: "Signal 1", sub: "Probe can't reach Mumbai", icon: "🔔", cat: "management", x: 140, y: 120, w: 230, info: "CloudWatch alarm on the Hyderabad probe: 3 bad minutes in a row." },
    { id: "s2", label: "Signal 2", sub: "DRS replication stalled", icon: "DRS", cat: "storage", x: 140, y: 350, w: 230, info: "DRS says data stopped arriving: replication lag over 2 minutes." },
    { id: "eb", label: "EventBridge", sub: "Every minute while in ALARM", icon: "EB", cat: "integration", x: 480, y: 120, w: 230, info: "Re-checks every minute, so a signal that arrives late still counts." },
    { id: "fn", label: "Launch Lambda", sub: "Both true + no recovery yet", icon: "λ", cat: "compute", x: 800, y: 235, w: 240, info: "Reads the alarm and DRS lag, and skips if a recovery instance already exists (the lock)." },
    { id: "drs", label: "DRS", sub: "StartRecovery", icon: "DRS", cat: "storage", x: 1130, y: 235, w: 200, info: "Launches the recovered database on its fixed IP. Route 53 follows once it's healthy." },
    { id: "oncall", label: "On-call paged", sub: "Can stop it in time", icon: "📟", cat: "client", x: 1130, y: 400, w: 220, info: "A human is told at the same moment, in case the signals are wrong." }
  ],
  edges: [
    { from: "s1", to: "eb", label: "ALARM", side: "h" },
    { from: "eb", to: "fn", label: "invoke", curve: 0 },
    { from: "s2", to: "fn", label: "lag?", dashed: true, curve: 0 },
    { from: "fn", to: "drs", label: "launch", side: "h" },
    { from: "fn", to: "oncall", label: "page", dashed: true, curve: 0 }
  ],
  steps: [
    { edge: 0, text: "The Hyderabad probe alarm fires" },
    { edges: [1, 2], text: "The Lambda checks the second signal: has DRS stopped receiving data?" },
    { edge: 3, text: "Both agree and nothing is launched yet: start the recovery" },
    { edge: 4, text: "On-call is paged at the same moment, and can still stop it" }
  ],
  outro: "Saves the minutes a human takes to decide. The risk: a wrong launch on bad signals."
};
