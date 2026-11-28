const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Cost reality check · 2",
  title: "A Mumbai server reads 2 TB/month",
  subtitle: "Same bytes, but now the reader is EC2, not a browser",
  columns: ["Option", "Transfer", "Other", "Monthly"],
  highlightCol: 3,
  rows: [
    ["Read Virginia bucket directly", "$41  ($0.02/GB inter-region)", "⚠️ + NAT gateway per-GB fee if in a private subnet", "~$41+"],
    ["Through CloudFront", "$223  ($0.109/GB edge → EC2)", "1 TB free → $112", "❌ $112–223"],
    ["Mumbai replica + gateway endpoint", "$0 reads (same region)", "Replicate 100 GB new data: $2 · store 500 GB copy: $12.50", "✅ ~$15"]
  ],
  footnote: "CloudFront bills edge → viewer transfer whether the viewer is a browser or an EC2 instance. Gateway VPC endpoints have no hourly or per-GB charge."
};
