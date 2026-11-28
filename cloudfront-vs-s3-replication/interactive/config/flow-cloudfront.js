const DIAGRAM = {
  theme: "dark",
  kicker: "Option A · CloudFront",
  title: "Only cache misses cross the ocean",
  subtitle: "The first view pays the trip to Virginia. Repeat views are served from a Mumbai edge.",
  watermark: "",
  height: 420,
  groups: [
    { label: "CloudFront edge · Mumbai", x: 420, y: 40, w: 300, h: 340, tone: "good" },
    { label: "us-east-1 · N. Virginia", x: 900, y: 40, w: 380, h: 340 }
  ],
  nodes: [
    { id: "user", label: "Browser in India", sub: "Signed URL", icon: "🧑‍💻", cat: "client", x: 140, y: 210, info: "Talks only to the nearest edge location, never to the bucket." },
    { id: "edge", label: "Edge cache", sub: "Caches + compresses", icon: "CF", cat: "network", x: 570, y: 210, info: "Keeps a copy until the TTL expires. Compresses text with brotli automatically." },
    { id: "s3",   label: "S3 bucket", sub: "Private, OAC only", icon: "S3", cat: "storage", x: 1090, y: 210, info: "Origin Access Control: only this distribution can read it. S3 → CloudFront transfer is free." }
  ],
  edges: [
    { from: "user", to: "edge", label: "GET", curve: -40 },
    { from: "edge", to: "s3",   label: "cache miss", curve: -50 },
    { from: "s3",   to: "edge", label: "file (free transfer)", curve: 50 },
    { from: "edge", to: "user", label: "2.1 MB → 125 KB", curve: 40 }
  ],
  steps: [
    { edge: 0, text: "First view: the browser asks the nearest edge, in Mumbai" },
    { edge: 1, text: "Cache miss: the edge goes to Virginia. This is the slow part" },
    { edge: 2, text: "S3 sends the full file. Transfer from S3 to CloudFront is free" },
    { edge: 3, text: "The edge caches it and sends it compressed: 1,436 ms total" },
    { edge: 0, text: "Next view of the same page: the edge already has it…" },
    { edge: 3, text: "…served from Mumbai in ~15–63 ms. Virginia never hears about it" }
  ],
  outro: "Great for pages people reopen. Brutal for pages opened only once."
};
