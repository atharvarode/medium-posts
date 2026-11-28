const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "TL;DR",
  title: "Three rules for cross-region S3",
  subtitle: "Screenshot this one",
  cols: 3,
  cards: [
    { icon: "🧑‍💻", title: "CloudFront is for people", text: "Browsers, repeat views, many cities. Cached pages: ~15–63 ms. First 1 TB/month free.", cat: "network" },
    { icon: "🖥️", title: "Replication is for servers", text: "Apps in another region. Pay $0.02/GB once, then read locally for free via a gateway endpoint.", cat: "storage" },
    { icon: "📦", title: "Compression is for everyone", text: "Gzipped files cut my CloudFront first view from 1,436 to 758 ms and storage by ~90%.", cat: "ml" }
  ],
  footnote: ""
};
