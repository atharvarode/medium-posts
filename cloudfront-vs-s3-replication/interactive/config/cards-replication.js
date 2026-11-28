const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "S3 Replication in one picture",
  title: "One feature, several flavors",
  subtitle: "All of them copy objects automatically and asynchronously from one bucket to another",
  cols: 3,
  cards: [
    { icon: "🌍", title: "Cross-Region (CRR)", text: "Copy to a bucket in another region: disaster recovery, compliance, or data close to compute.", cat: "storage" },
    { icon: "📍", title: "Same-Region (SRR)", text: "Copy within a region: aggregate logs, or keep prod and test copies in separate accounts.", cat: "storage" },
    { icon: "📚", title: "Batch Replication", text: "Copy objects that already existed before the rule, or retry ones that failed.", cat: "integration" },
    { icon: "⏱️", title: "Replication Time Control", text: "SLA-backed: designed to copy objects within 15 minutes, with metrics and alerts. $0.015/GB extra.", cat: "management" },
    { icon: "🔄", title: "Two-way replication", text: "Buckets in two regions replicate to each other, so both sides can write.", cat: "integration" },
    { icon: "🧊", title: "Cheaper copies", text: "Land the replica in a different storage class (e.g. Glacier) or a different, locked-down account.", cat: "security" }
  ],
  footnote: ""
};
