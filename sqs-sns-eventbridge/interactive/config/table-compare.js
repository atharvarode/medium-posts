const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Side by side",
  title: "SQS vs SNS vs EventBridge",
  subtitle: "Same goal, decoupling services, three very different shapes",
  columns: ["", "SQS · queue", "SNS · topic", "EventBridge · bus"],
  highlightCol: -1,
  rows: [
    ["In one word", "Waits", "Shouts", "Routes"],
    ["Delivery", "Consumers pull", "Pushed to subscribers", "Pushed to rule targets"],
    ["Who gets a message", "One consumer", "Every subscriber", "Every matching rule (up to 5 targets each)"],
    ["Stores messages", "✅ Up to 14 days", "❌ No (retries, then DLQ)", "⚠️ Archive & replay; enhanced bus keeps 24 h+"],
    ["Filtering", "❌ Consumer decides", "⚠️ Filter policies", "✅ Rich content-based rules"],
    ["Ordering", "⚠️ FIFO queues", "⚠️ FIFO topics", "⚠️ Enhanced bus only"],
    ["AWS & SaaS events", "❌ No", "⚠️ Some services", "✅ Built in"],
    ["Price (us-east-1)", "$0.40 / M requests", "$0.50 / M publishes", "$1.00 / M events (classic)"]
  ],
  footnote: "Prices from the AWS Price List, December 2026. First 1M SQS requests and 1M SNS publishes each month are free. Payloads are billed in 64 KB chunks."
};
