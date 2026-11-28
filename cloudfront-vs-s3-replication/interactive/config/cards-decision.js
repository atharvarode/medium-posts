const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "Decision guide",
  title: "Which one do I need?",
  subtitle: "Start with who is fetching the file, then how often it's reopened",
  cols: 3,
  cards: [
    { icon: "🔁", title: "Browsers reopen the same files", text: "CloudFront. Cached views take ~15–63 ms. Store files gzipped to halve first views.", cat: "network" },
    { icon: "🖥️", title: "Servers in one region read them", text: "Replicate to that region and read via a gateway endpoint. A CDN adds cost, not speed.", cat: "storage" },
    { icon: "⚡", title: "Every first view must be fast", text: "Gzipped regional copy: 96 ms on the first view, if a ~30 s delay for new files is OK.", cat: "storage" },
    { icon: "🌍", title: "Readers in many countries", text: "CloudFront. One distribution, many edge locations; a replica only helps one region.", cat: "network" },
    { icon: "🛟", title: "Need a DR copy or compliance", text: "Replication, with Replication Time Control if you need a 15-minute SLA.", cat: "security" },
    { icon: "🤝", title: "All of the above", text: "Use both: replicate to Mumbai and put CloudFront in front of the replica.", cat: "integration" }
  ],
  footnote: ""
};
