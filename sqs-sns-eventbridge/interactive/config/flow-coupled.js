const DIAGRAM = {
  theme: "dark",
  kicker: "The problem",
  title: "Checkout waits for everything",
  subtitle: "The order service calls five systems in a row before it can answer the customer.",
  watermark: "",
  height: 560,
  groups: [],
  nodes: [
    { id: "app",   label: "Customer app", sub: "Taps Place order", icon: "📱", cat: "client", x: 140, y: 280, info: "Waits for a single answer: is my order placed?" },
    { id: "order", label: "Order service", sub: "Calls each one, in order", icon: "EC2", cat: "compute", x: 520, y: 280, info: "Knows about every downstream system. Any slow one slows checkout." },
    { id: "rest",  label: "Restaurant", sub: "120 ms", icon: "🍳", cat: "client", x: 1060, y: 60, info: "Needs the order to start cooking." },
    { id: "rider", label: "Rider matching", sub: "300 ms", icon: "🛵", cat: "client", x: 1060, y: 170, info: "Needs the order to assign a rider." },
    { id: "sms",   label: "SMS provider", sub: "4,000 ms tonight", icon: "💬", cat: "security", x: 1060, y: 280, info: "Third-party, and slow on a Friday night." },
    { id: "stats", label: "Analytics", sub: "80 ms", icon: "📊", cat: "analytics", x: 1060, y: 390, info: "Nobody is waiting for this one, yet checkout waits anyway." },
    { id: "fraud", label: "Fraud check", sub: "250 ms", icon: "🛡️", cat: "security", x: 1060, y: 500, info: "Only really matters for big orders." }
  ],
  edges: [
    { from: "app", to: "order", label: "POST /orders", curve: -30 },
    { from: "order", to: "rest", label: "", curve: 0, side: "h" },
    { from: "order", to: "rider", label: "", curve: 0, side: "h" },
    { from: "order", to: "sms", label: "", curve: 0, side: "h" },
    { from: "order", to: "stats", label: "", curve: 0, side: "h" },
    { from: "order", to: "fraud", label: "", curve: 0, side: "h" },
    { from: "order", to: "app", label: "~4.8 s later", curve: 30 }
  ],
  steps: [
    { edge: 0, text: "8 PM Friday: a customer taps Place order" },
    { edge: 1, text: "Call 1: tell the restaurant (120 ms)" },
    { edge: 2, text: "Call 2: find a rider (300 ms)" },
    { edge: 3, text: "Call 3: text the customer… the SMS provider takes 4 seconds tonight" },
    { edge: 4, text: "Call 4: analytics. Nobody needs this right now, but we wait anyway" },
    { edge: 5, text: "Call 5: fraud check" },
    { edge: 6, text: "Finally, 'order placed', almost 5 seconds later. Many apps time out first" }
  ],
  outro: "One slow dependency makes checkout slow for everyone."
};
