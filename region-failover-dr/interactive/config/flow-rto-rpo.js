const DIAGRAM = {
  theme: "dark",
  kicker: "Disaster recovery in two numbers",
  title: "RPO looks back, RTO looks forward",
  subtitle: "Measured in the Region switch run. RPO = data you lose before the failure. RTO = time you're down after it.",
  watermark: "",
  height: 300,
  groups: [
    { label: "RPO · 2.5 s of data lost", x: 10, y: 70, w: 420, h: 170, tone: "bad" },
    { label: "RTO · 14 m 48 s of downtime", x: 450, y: 70, w: 830, h: 170, tone: "good" }
  ],
  nodes: [
    { id: "copy", label: "Last write copied", sub: "07:03:19.6", icon: "💾", cat: "storage", x: 115, y: 160, w: 190, info: "The newest heartbeat row that reached Hyderabad before the cut." },
    { id: "fail", label: "Mumbai fails", sub: "07:03:22 · T0", icon: "🔴", cat: "security", x: 330, y: 160, w: 180, info: "The network to the Mumbai database is cut. Writes after the last copied one are lost." },
    { id: "alarm", label: "Alarm", sub: "T + 4:22", icon: "🔔", cat: "management", x: 560, y: 160, w: 170, info: "The probe in Hyderabad saw 3 bad minutes in a row." },
    { id: "ok", label: "Approved", sub: "T + 6:15", icon: "✅", cat: "client", x: 740, y: 160, w: 170, info: "On-call started the Region switch plan and the approver said yes." },
    { id: "db", label: "DB up", sub: "T + 13:46", icon: "EC2", cat: "compute", x: 920, y: 160, w: 170, info: "DRS converted and launched the recovery server; PostgreSQL accepts connections." },
    { id: "app", label: "App back", sub: "T + 14:48", icon: "📱", cat: "network", x: 1150, y: 160, w: 200, info: "DNS answers the Hyderabad IP and the app reconnects." }
  ],
  edges: [
    { from: "copy", to: "fail", label: "" },
    { from: "fail", to: "alarm", label: "" },
    { from: "alarm", to: "ok", label: "" },
    { from: "ok", to: "db", label: "" },
    { from: "db", to: "app", label: "" }
  ],
  steps: [
    { edge: 0, text: "Writes in the last 2.5 s before the cut never reach Hyderabad: that's the RPO" },
    { edge: 1, text: "From the failure, the clock starts: detection takes about 4 minutes" },
    { edge: 2, text: "A human approves the failover" },
    { edge: 3, text: "DRS brings the database up in Hyderabad" },
    { edge: 4, text: "DNS moves and the app is back: that's the RTO" }
  ],
  outro: "Waiting longer to fail over adds to RTO. It never changes RPO."
};
