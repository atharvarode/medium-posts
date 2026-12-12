const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Cost reality check",
  title: "What the replica adds to your bill",
  subtitle: "On top of your normal Cognito charges. Example: 50,000 monthly active users (MAU).",
  columns: ["Item", "Price", "50,000 MAU / month"],
  highlightCol: 2,
  nowrap: true,
  rows: [
    ["Replication add-on (Essentials)", "$0.0045 per MAU per replica", "≈ $225"],
    ["Replication add-on (Plus)", "$0.006 per MAU per replica", "≈ $300"],
    ["KMS multi-Region key + replica", "$1 per key per month", "$2"],
    ["Lite tier", "Not available", "❌ Upgrade first"],
    ["This lab (about 1 hour)", "—", "✅ < $1"]
  ],
  footnote: "Public pricing as announced, December 2026. Replication is an add-on for Essentials and Plus only. KMS keys keep billing until their deletion window (min. 7 days) ends."
};
