const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Side by side",
  title: "CloudFront vs S3 Cross-Region Replication",
  subtitle: "Same problem, opposite strategies: cache near readers vs copy near readers",
  columns: ["", "CloudFront", "S3 Replication (Mumbai copy)"],
  highlightCol: -1,
  rows: [
    ["Repeat view (measured)", "✅ 15–63 ms from the edge", "⚠️ 96 ms gzipped, 188 ms plain"],
    ["First view (measured)", "❌ 758–1,436 ms: cache miss goes to Virginia", "✅ 96 ms: the copy is already there"],
    ["New file visible", "✅ Immediately", "⚠️ After replication: 24–32 s measured"],
    ["Compression", "✅ Automatic (brotli/gzip at the edge)", "⚠️ Only if you store files gzipped"],
    ["Best reader", "Browsers, in many cities", "Servers in one region"],
    ["Second copy for DR", "❌ No, it's a cache", "✅ Yes, a full versioned copy"],
    ["Setup", "Distribution, OAC, bucket policy, signed URLs", "Versioning on both buckets, IAM role, rule, Batch Replication"]
  ],
  footnote: "Latency medians from my test (Mumbai client, Nov 2026)."
};
