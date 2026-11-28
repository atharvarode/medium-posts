const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "The full scoreboard",
  title: "All five options, measured from Mumbai",
  subtitle: "Median time to download a page. Same 30 HTML pages, same laptop, same day.",
  columns: ["Option", "First view", "Repeat view", "Repeat, new connection", "Bytes (420 KB page)", "New file visible"],
  highlightCol: -1,
  nowrap: true,
  rows: [
    ["S3 Virginia, direct", "576 ms", "576 ms", "❌ 2,844 ms", "420 KB", "✅ Immediately"],
    ["CloudFront, original files", "❌ 1,436 ms", "✅ 15 ms", "677 ms", "✅ 19 KB", "✅ Immediately"],
    ["CloudFront, gzipped files", "758 ms", "✅ 16 ms", "692 ms", "✅ 21 KB", "✅ Immediately"],
    ["Mumbai copy, plain", "188 ms", "188 ms", "1,147 ms", "420 KB", "⚠️ After ~25 s"],
    ["Mumbai copy, gzipped", "✅ 96 ms", "96 ms", "980 ms", "✅ 23 KB", "⚠️ After ~25 s"]
  ],
  footnote: "\"First view\" = nobody has opened the page yet (only CloudFront has a cache, so the others don't change). Connection already open unless stated. CloudFront rows come from a second run the same day."
};
