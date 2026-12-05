const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "TL;DR",
  title: "Queue, topic or bus: the cheat-sheet",
  subtitle: "Screenshot this one",
  cols: 4,
  cards: [
    { icon: "⏳", title: "SQS waits", text: "One consumer per message. Buffers spikes, retries, dead-letter queue. $0.40/M.", cat: "integration" },
    { icon: "📣", title: "SNS shouts", text: "Every subscriber gets a copy, instantly. No storage. $0.50/M.", cat: "network" },
    { icon: "🧭", title: "EventBridge routes", text: "Content-based rules, AWS + SaaS events, archive & replay. $1.00/M classic.", cat: "ml" },
    { icon: "🤝", title: "Production default", text: "SNS or EventBridge in front, one SQS queue per consumer. Batch your SQS calls.", cat: "compute" }
  ],
  footnote: "us-east-1 prices, December 2026"
};
