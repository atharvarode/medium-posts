const DIAGRAM = {
  theme: "dark",
  kicker: "Failback",
  title: "When Mumbai comes back",
  subtitle: "What each kind of record did once the Mumbai database answered again, while Hyderabad was still serving.",
  watermark: "",
  height: 420,
  groups: [],
  nodes: [
    { id: "mum", label: "Mumbai is back", sub: "Database answers again", icon: "🟢", cat: "compute", x: 150, y: 205, w: 230, info: "The network was restored while Hyderabad was still live." },
    { id: "r53", label: "Route 53 health checks", sub: "Options A and B", icon: "R53", cat: "network", x: 520, y: 90, w: 250, info: "The Mumbai check turns healthy, so the primary answer wins again." },
    { id: "arc", label: "ARC-controlled record", sub: "Options C and D", icon: "ARC", cat: "management", x: 520, y: 320, w: 250, info: "ARC's health checks only change when a plan runs or a switch is flipped." },
    { id: "back", label: "⚠️ Back to Mumbai by itself", sub: "2 m 23 s later", icon: "↩️", cat: "security", x: 1020, y: 90, w: 300, info: "Writes made in Hyderabad stay in Hyderabad, so the app now sees older data." },
    { id: "stay", label: "✅ Stays on Hyderabad", sub: "Until you run the return plan", icon: "📌", cat: "storage", x: 1020, y: 320, w: 300, info: "You copy data back first, then move the name on purpose." }
  ],
  edges: [
    { from: "mum", to: "r53", label: "", curve: 0 },
    { from: "r53", to: "back", label: "", side: "h" },
    { from: "mum", to: "arc", label: "", curve: 0 },
    { from: "arc", to: "stay", label: "", side: "h" }
  ],
  steps: [
    { edges: [0, 1], text: "Plain Route 53 failover switches back on its own" },
    { edges: [2, 3], text: "With ARC in charge, the name waits for a human" }
  ],
  outro: "Failing back is a data problem first: copy Hyderabad's writes home, then move the name."
};
