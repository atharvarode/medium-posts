const DIAGRAM = {
  theme: "dark",
  kicker: "EventBridge · the dispatch desk",
  title: "Rules read each event and route it",
  subtitle: "Routing is based on what's inside the event, not just on who subscribed.",
  watermark: "",
  height: 480,
  groups: [{ label: "Event bus: orders", x: 445, y: 30, w: 270, h: 420, tone: "good" }],
  nodes: [
    { id: "order", label: "Order service", sub: "PutEvents", icon: "EC2", cat: "compute", x: 150, y: 240, info: "Sends a JSON event: source food.orders, detail-type OrderPlaced, detail {total, city, type}." },
    { id: "bus",   label: "Rules", sub: "Match on content", icon: "EB", cat: "integration", x: 580, y: 240, info: "Each rule has a JSON pattern and up to 5 targets. One event can match many rules." },
    { id: "stats", label: "Analytics", sub: "Rule: every order", icon: "📊", cat: "analytics", x: 1090, y: 80, info: "Pattern: { source: [food.orders] }" },
    { id: "fraud", label: "Fraud check", sub: "Rule: total > 2,000", icon: "🛡️", cat: "security", x: 1090, y: 240, info: "Pattern: { detail: { total: [{ numeric: ['>', 2000] }] } }" },
    { id: "store", label: "Dark store", sub: "Rule: type = grocery", icon: "🛒", cat: "client", x: 1090, y: 400, info: "Pattern: { detail: { type: ['grocery'] } }" }
  ],
  edges: [
    { from: "order", to: "bus", label: "₹2,400 meal", curve: -30 },
    { from: "bus", to: "stats", label: "", curve: 0 },
    { from: "bus", to: "fraud", label: "", curve: 0 },
    { from: "order", to: "bus", label: "₹300 grocery", curve: 30 },
    { from: "bus", to: "store", label: "", curve: 0 }
  ],
  steps: [
    { edge: 0, text: "A ₹2,400 restaurant order arrives on the bus" },
    { edges: [1, 2], text: "Two rules match: analytics (every order) and fraud check (over ₹2,000)" },
    { edge: 3, text: "Next, a ₹300 grocery order arrives" },
    { edges: [1, 4], text: "This time analytics and the dark store get it. Fraud check never sees it" }
  ],
  outro: "Same bus, different paths, decided by the event's content."
};
