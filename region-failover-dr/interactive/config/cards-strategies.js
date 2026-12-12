const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "Four DR strategies on AWS",
  title: "Where this setup sits",
  subtitle: "From cheapest and slowest to most expensive and fastest (AWS disaster recovery whitepaper)",
  cols: 4,
  cards: [
    { icon: "🗄️", title: "Backup & restore", text: "Restore from backups into a new region. RPO and RTO in hours. Lowest cost.", cat: "storage" },
    { icon: "🔥", title: "Pilot light ← this test", text: "Data copied all the time, servers start only on failover. RPO seconds to minutes, RTO tens of minutes.", cat: "compute" },
    { icon: "♨️", title: "Warm standby", text: "A scaled-down copy always running, scaled up on failover. RTO in minutes.", cat: "network" },
    { icon: "🌍", title: "Active / active", text: "Both regions serve traffic all the time. RTO and RPO near zero. Highest cost.", cat: "management" }
  ],
  footnote: "DRS fits the pilot-light pattern: continuous block replication, recovery servers launched on demand."
};
