const HERO = {
  theme: "dark",
  kicker: "AWS · CloudFront vs S3 Replication",
  title: "Cache it or <em>copy it?</em>",
  subtitle: "Choosing between CloudFront and S3 Cross-Region Replication, with real latency and cost numbers measured from Mumbai.",
  author: "",
  glow: "#8C4FFF",
  tiles: [
    { icon: "CF",  label: "CloudFront",          cat: "network",  x: 260, y: 280, big: true },
    { icon: "S3",  label: "S3 · us-east-1",      cat: "storage",  x: 450, y: 100 },
    { icon: "S3",  label: "S3 replica · Mumbai", cat: "storage",  x: 450, y: 470 },
    { icon: "EC2", label: "App server",          cat: "compute",  x: 70,  y: 470 },
    { icon: "🌏",  label: "Users in India",      cat: "client",   x: 70,  y: 100 }
  ]
};
