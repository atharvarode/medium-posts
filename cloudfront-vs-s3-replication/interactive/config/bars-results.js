const TABLE = {
  theme: "dark",
  layout: "bars",
  kicker: "Measured from Mumbai",
  title: "What I actually measured",
  subtitle: "Median time to download a page, 30 real HTML pages (32 KB–2.1 MB), connection already open",
  bars: { unit: "ms", max: 1500, groups: [
    { label: "Repeat view", note: "someone opened this page before", items: [
      { label: "S3 in Virginia, direct", sub: "what I had", value: 576, cat: "client", tone: "lose" },
      { label: "Mumbai copy, plain", sub: "replication", value: 188, cat: "storage" },
      { label: "Mumbai copy, gzipped", sub: "replication + gzip", value: 96, cat: "storage" },
      { label: "CloudFront, cached", sub: "edge in Mumbai", value: 63, cat: "network", tone: "win" }
    ]},
    { label: "First view", note: "nobody has opened this page yet", items: [
      { label: "S3 in Virginia, direct", sub: "no cache, same as repeat", value: 576, cat: "client" },
      { label: "CloudFront, original files", sub: "cache miss → Virginia", value: 1436, cat: "network", tone: "lose" },
      { label: "CloudFront, gzipped files", sub: "smaller trip to Virginia", value: 758, cat: "network" },
      { label: "Mumbai copy, gzipped", sub: "no cache needed", value: 96, cat: "storage", tone: "win" }
    ]}
  ]},
  footnote: "Downloaded from a laptop in Mumbai, Nov 2026. Medians of 3–5 downloads per file. CloudFront first-view numbers come from a second run the same day."
};
