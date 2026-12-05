const HERO = {
  theme: "dark",
  kicker: "AWS · Messaging",
  title: "Queue, topic <em>or bus?</em>",
  subtitle: "SQS vs SNS vs EventBridge, explained with a food-delivery app, and a 10-second rule for picking the right one.",
  author: "",
  glow: "#E7157B",
  tiles: [
    { icon: "EB",  label: "EventBridge · routes",  cat: "integration", x: 260, y: 280, big: true },
    { icon: "SQS", label: "SQS · waits",           cat: "integration", x: 450, y: 100 },
    { icon: "SNS", label: "SNS · shouts",          cat: "integration", x: 450, y: 470 },
    { icon: "🛵",  label: "Rider",                 cat: "client",      x: 70,  y: 470 },
    { icon: "🍔",  label: "New order",             cat: "client",      x: 70,  y: 100 }
  ]
};
