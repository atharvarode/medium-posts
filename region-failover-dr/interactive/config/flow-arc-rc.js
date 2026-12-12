const DIAGRAM = {
  theme: "dark",
  kicker: "Option D · how routing control is set up",
  title: "On/off switches that survive a region outage",
  subtitle: "A cluster spread across 5 regions holds the switches. Each switch drives a Route 53 health check.",
  watermark: "",
  height: 500,
  groups: [{ label: "Control panel", x: 390, y: 40, w: 500, h: 430 }],
  nodes: [
    { id: "cl", label: "Cluster", sub: "5 regional endpoints · $2.50/h", icon: "ARC", cat: "management", x: 150, y: 245, w: 240, info: "Ready in 16 seconds. Endpoints in us-west-2, us-east-1, eu-west-1, ap-northeast-1, ap-southeast-2. Flip through any of them." },
    { id: "sm", label: "Switch: Mumbai", sub: "ON → OFF", icon: "🎚️", cat: "client", x: 640, y: 120, w: 230, info: "Routing control for the Mumbai answer." },
    { id: "sh", label: "Switch: Hyderabad", sub: "OFF → ON", icon: "🎚️", cat: "client", x: 640, y: 260, w: 230, info: "Routing control for the Hyderabad answer." },
    { id: "rule", label: "Safety rule", sub: "At least 1 switch ON", icon: "🛡️", cat: "security", x: 640, y: 400, w: 230, info: "Rejected my attempt to turn both regions off." },
    { id: "hm", label: "Health check", sub: "Healthy = switch ON", icon: "R53", cat: "network", x: 1100, y: 120, w: 220, info: "A RECOVERY_CONTROL health check attached to the PRIMARY (Mumbai) answer." },
    { id: "hh", label: "Health check", sub: "Healthy = switch ON", icon: "R53", cat: "network", x: 1100, y: 260, w: 220, info: "Attached to the SECONDARY (Hyderabad) answer." }
  ],
  edges: [
    { from: "cl", to: "sm", label: "", curve: 0 },
    { from: "cl", to: "sh", label: "", curve: 0 },
    { from: "sm", to: "hm", label: "", side: "h" },
    { from: "sh", to: "hh", label: "", side: "h" },
    { from: "rule", to: "sh", label: "guards", dashed: true }
  ],
  steps: [
    { edges: [0, 1], text: "The cluster holds two switches in a control panel" },
    { edges: [2, 3], text: "Each switch drives a health check on the failover record" },
    { edge: 4, text: "A safety rule blocks turning both regions off" }
  ],
  outro: "Flip: Hyderabad ON, Mumbai OFF. Clients moved 61 s later. The cluster bills every hour, used or not."
};
