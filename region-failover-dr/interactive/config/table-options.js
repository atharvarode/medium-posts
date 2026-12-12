const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Four ways to throw the switch",
  title: "Same DRS copy, four control options",
  subtitle: "They all use the same replicated data and fixed IPs. They differ in who decides and what moves DNS.",
  columns: ["Option", "Who launches DRS", "What moves DNS", "Goes back to Mumbai", "Control cost / month"],
  highlightCol: -1,
  rows: [
    ["A · Route 53 + a person", "On-call, after the alarm", "Route 53 health checks, once Hyderabad is healthy", "⚠️ By itself when Mumbai recovers", "✅ ≈ $1–3"],
    ["B · Route 53 + auto launch", "Lambda, when two signals agree", "Route 53 health checks", "⚠️ By itself when Mumbai recovers", "✅ ≈ $1–3"],
    ["C · ARC Region switch", "A plan step, after approval", "The plan's Route 53 step", "✅ Only via the return plan", "$70 per plan"],
    ["D · ARC routing control", "On-call, by hand", "A person flips an on/off switch", "✅ Only when flipped back", "❌ ≈ $1,825 (cluster)"]
  ],
  footnote: "Public pricing, December 2026: Route 53 health check ≈ $0.50/month, CloudWatch alarm $0.10/month, Region switch $70 per plan per month, routing control cluster $2.50/hour. DRS is extra and the same for all four."
};
