const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "The stopwatch",
  title: "RTO, step by step",
  subtitle: "Minutes after Mumbai stopped answering (mm:ss). Two measured runs, same database, same DRS copy.",
  columns: ["What happened", "A · Route 53 + a person", "C · ARC Region switch"],
  highlightCol: 2,
  nowrap: true,
  rows: [
    ["Outage detected (probe in Hyderabad)", "04:20", "04:22"],
    ["Go decision (launch / approval)", "07:02", "06:15"],
    ["Recovery server running", "14:11", "12:17"],
    ["Database accepting connections", "15:36", "13:46"],
    ["App resolves the Hyderabad IP", "17:52", "✅ 14:48"]
  ],
  footnote: "t3-class PostgreSQL server with an 8 GiB disk, Mumbai → Hyderabad, 12 Dec 2026. DNS TTL 30 s. RPO: ≈ 2.5 s (Region switch run), ≈ 8.5 s (auto-launch run)."
};
