const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Cost reality check",
  title: "10 million orders a month, 3 consumers",
  subtitle: "Each consumer has its own SQS queue. About 2 KB per order, us-east-1.",
  columns: ["Design", "Router", "SQS (3 queues)", "Total / month"],
  highlightCol: 3,
  nowrap: true,
  rows: [
    ["SNS → SQS, one message at a time", "$4.50", "❌ $35.60", "$40.10"],
    ["SNS → SQS, batched receive + delete", "$4.50", "✅ $14.00", "✅ $18.50"],
    ["EventBridge classic → SQS, batched", "$10.00", "$14.00", "$24.00"],
    ["EventBridge enhanced → SQS, batched", "≈ $6.60", "$14.00", "≈ $20.60"]
  ],
  footnote: "SQS: send + receive + delete per message, $0.40 per million after 1M free. Batched = receive and delete 10 at a time. Enhanced bus estimate: 20 GB in at $0.18/GB + 60 GB out at $0.05/GB. Excludes data transfer and consumer compute."
};
