const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Cost reality check · 1",
  title: "Serving 2 TB/month to browsers in India",
  subtitle: "List prices, before free tiers (Nov 2026). Compression changes the answer more than routing does.",
  columns: ["Option", "Images / PDFs (sent as-is)", "HTML / JSON (compressed ~17×)", "Notes"],
  highlightCol: 2,
  rows: [
    ["S3 Virginia → users", "$184  ($0.09/GB)", "$11  (only if stored gzipped)", "Slow: 576 ms per page"],
    ["CloudFront → users", "$223  ($0.109/GB)", "$13  (automatic brotli)", "✅ First 1 TB/month free"],
    ["Mumbai replica → users", "$224  ($0.1093/GB)", "$14  (only if stored gzipped)", "+ second copy + $0.02/GB to replicate"]
  ],
  footnote: "2 TB = 2,048 GB. Compressed column uses the ratios from my test (brotli 17.8×, stored gzip 16.5×). Request charges are cents at this scale."
};
