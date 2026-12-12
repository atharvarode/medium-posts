const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "TL;DR",
  title: "Disaster recovery on AWS: the cheat-sheet",
  subtitle: "Screenshot this one",
  cols: 4,
  cards: [
    { icon: "💾", title: "DRS copies", text: "Seconds-behind block copy. Recovery server ready in about 7 minutes. RPO: 2.5 s.", cat: "storage" },
    { icon: "👀", title: "Probe from outside", text: "Watch the primary from the DR region. A dead region can't report itself.", cat: "compute" },
    { icon: "🔀", title: "Route 53 points", text: "Failover record, private zone, TTL 30 s. Clients moved 2 m 16 s after the DB was up.", cat: "network" },
    { icon: "📋", title: "ARC runs it", text: "Region switch: approve once, every step timed. RTO: 14 m 48 s.", cat: "management" }
  ],
  footnote: "Measured Mumbai → Hyderabad, December 2026"
};
