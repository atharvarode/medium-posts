const DIAGRAM = {
  theme: "dark",
  kicker: "Better together",
  title: "A router in front, a queue per consumer",
  subtitle: "SNS or EventBridge decides who gets the message. SQS protects each consumer from the others.",
  watermark: "",
  height: 460,
  groups: [
    { label: "Router decides who", x: 340, y: 30, w: 280, h: 400 },
    { label: "One buffer per consumer", x: 700, y: 30, w: 280, h: 400, tone: "good" }
  ],
  nodes: [
    { id: "order", label: "Order service", sub: "Publishes once", icon: "EC2", cat: "compute", x: 130, y: 230, info: "Answers the customer in milliseconds." },
    { id: "router", label: "SNS or EventBridge", sub: "Fan-out / routing", icon: "SNS", cat: "integration", x: 480, y: 230, info: "SNS for simple fan-out, EventBridge when routing depends on content." },
    { id: "q1", label: "rider-queue", sub: "SQS", icon: "SQS", cat: "integration", x: 840, y: 80, info: "Rider service drains it at its own pace." },
    { id: "q2", label: "sms-queue", sub: "SQS", icon: "SQS", cat: "integration", x: 840, y: 230, info: "Grows when the SMS provider is slow. Nobody else notices." },
    { id: "q3", label: "analytics-queue", sub: "SQS", icon: "SQS", cat: "integration", x: 840, y: 380, info: "Can be processed in big batches." },
    { id: "c1", label: "Rider", icon: "🛵", cat: "client", x: 1165, y: 80, w: 185, info: "" },
    { id: "c2", label: "SMS", icon: "💬", cat: "client", x: 1165, y: 230, w: 185, info: "" },
    { id: "c3", label: "Analytics", icon: "📊", cat: "client", x: 1165, y: 380, w: 185, info: "" }
  ],
  edges: [
    { from: "order", to: "router", label: "", curve: 0 },
    { from: "router", to: "q1", label: "", curve: 0, side: "h" },
    { from: "router", to: "q2", label: "", curve: 0, side: "h" },
    { from: "router", to: "q3", label: "", curve: 0, side: "h" },
    { from: "q1", to: "c1", label: "", curve: 0 },
    { from: "q2", to: "c2", label: "", curve: 0 },
    { from: "q3", to: "c3", label: "", curve: 0 }
  ],
  steps: [
    { edge: 0, text: "Publish once" },
    { edges: [1, 2, 3], text: "The router delivers a copy to each consumer's queue" },
    { edges: [4, 5, 6], text: "Each consumer pulls at its own pace" }
  ],
  outro: "A slow consumer only slows its own queue."
};
