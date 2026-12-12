const DIAGRAM = {
  theme: "dark",
  kicker: "The setup",
  title: "One database, two regions, one name",
  subtitle: "DRS keeps a live copy in Hyderabad. The app only knows a DNS name, never an IP address.",
  watermark: "",
  height: 520,
  groups: [
    { label: "Mumbai · ap-south-1 (primary)", x: 340, y: 30, w: 290, h: 460, tone: "bad" },
    { label: "Hyderabad · ap-south-2 (DR)", x: 880, y: 30, w: 330, h: 460, tone: "good" }
  ],
  nodes: [
    { id: "app", label: "Your app", sub: "db.myapp.internal", icon: "📱", cat: "client", x: 140, y: 170, w: 220, info: "Connects to a private DNS name. It never stores the database IP." },
    { id: "dns", label: "Route 53", sub: "Private zone · TTL 30 s", icon: "R53", cat: "network", x: 140, y: 420, w: 220, info: "Failover record: primary answer = Mumbai IP, secondary = Hyderabad IP. Health checks decide which one is returned." },
    { id: "db", label: "Database", sub: "PostgreSQL on EC2 · 10.20.1.50", icon: "EC2", cat: "compute", x: 485, y: 170, w: 240, info: "The primary database, with the DRS agent installed. Writes one heartbeat row per second so we can measure data loss." },
    { id: "probe", label: "Probe", sub: "Lambda, checks Mumbai", icon: "λ", cat: "compute", x: 1045, y: 100, info: "Checks the Mumbai DB from outside Mumbai every 10 s, so a dead region can't report itself healthy." },
    { id: "staging", label: "DRS staging", sub: "Replication server + disks", icon: "DRS", cat: "storage", x: 1045, y: 260, info: "A small replication server receives block-level changes within seconds. Point-in-time snapshots are kept." },
    { id: "rec", label: "Recovered DB", sub: "On demand · 10.30.1.50", icon: "EC2", cat: "compute", x: 1045, y: 420, info: "Doesn't exist until you start a recovery. Same data, fixed IP from the launch template." }
  ],
  edges: [
    { from: "app", to: "db", label: "SQL", side: "h" },
    { from: "db", to: "staging", label: "continuous copy", dashed: true, curve: 20 },
    { from: "probe", to: "db", label: "is Mumbai up?", dashed: true, curve: -20 },
    { from: "staging", to: "rec", label: "StartRecovery" },
    { from: "dns", to: "rec", label: "name now answers 10.30.1.50", side: "h" },
    { from: "app", to: "dns", label: "resolve name" }
  ],
  steps: [
    { edges: [5, 0], text: "Normal day: the app resolves the name and talks to Mumbai" },
    { edge: 1, text: "DRS copies every disk change to Hyderabad, seconds behind" },
    { edge: 2, text: "Mumbai goes dark. The probe in Hyderabad notices after about 4 minutes" },
    { edge: 3, text: "DRS boots a recovered DB from the latest copy (about 7 minutes)" },
    { edge: 4, text: "DNS answers the Hyderabad IP and the app reconnects" }
  ],
  outro: "Copy the data, notice the outage, move the name: three jobs, three services."
};
