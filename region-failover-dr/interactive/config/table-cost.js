const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Cost reality check",
  title: "What it costs to be ready",
  subtitle: "Monthly list prices, plus what this whole experiment actually cost",
  columns: ["Item", "Price", "For one small server"],
  highlightCol: 2,
  nowrap: true,
  rows: [
    ["DRS (per source server)", "$0.028 / hour", "≈ $20 / month"],
    ["DRS replication server + staging disks", "EC2 + EBS rates", "≈ $15–20 / month"],
    ["Route 53 health checks + alarms", "≈ $0.50 + $0.10 each", "✅ ≈ $1–3 / month"],
    ["ARC Region switch", "$70 per plan / month", "$70 / month"],
    ["ARC routing control", "$2.50 per cluster-hour", "❌ ≈ $1,825 / month"],
    ["This whole lab (≈ 3.5 hours)", "—", "✅ ≈ $4–5 total"]
  ],
  footnote: "Recovery instances in the DR region are billed only while running (drills and real failovers). Data transfer for the initial copy and changes is extra."
};
