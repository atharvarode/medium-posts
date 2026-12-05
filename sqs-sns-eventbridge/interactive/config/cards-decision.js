const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "Decision guide",
  title: "Which one do I need?",
  subtitle: "Ask these in order. Most systems end up answering yes to two of them.",
  cols: 3,
  cards: [
    { icon: "⏳", title: "1. Must the work wait safely?", text: "Spikes, slow workers, retries, nothing lost → SQS. Add FIFO if order matters.", cat: "integration" },
    { icon: "📣", title: "2. Do many systems need it?", text: "Same message to several consumers, fast and simple → SNS, usually in front of SQS queues.", cat: "network" },
    { icon: "🧭", title: "3. Does routing depend on content?", text: "Or do events come from AWS services and SaaS tools → EventBridge.", cat: "ml" }
  ],
  footnote: ""
};
