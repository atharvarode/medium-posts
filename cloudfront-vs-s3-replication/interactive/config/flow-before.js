const DIAGRAM = {
  theme: "dark",
  kicker: "The problem",
  title: "Every page view crosses the planet",
  subtitle: "App and users in Mumbai, files in Virginia: ~193 ms per round trip, $0.02 per GB",
  watermark: "",
  height: 400,
  groups: [
    { label: "ap-south-1 · Mumbai", x: 10, y: 40, w: 690, h: 330 },
    { label: "us-east-1 · N. Virginia", x: 880, y: 40, w: 400, h: 330, tone: "bad" }
  ],
  nodes: [
    { id: "user", label: "User in Mumbai", sub: "Opens a report page", icon: "🧑‍💻", cat: "client", x: 150, y: 205, info: "Waits for every byte to come from the other side of the world." },
    { id: "app",  label: "App server (EC2)", sub: "Renders the page", icon: "EC2", cat: "compute", x: 560, y: 205, info: "Runs in Mumbai, but its files don't." },
    { id: "s3",   label: "S3 bucket", sub: "All the report files", icon: "S3", cat: "storage", x: 1080, y: 205, info: "Every GET from Mumbai is billed as inter-region transfer: $0.02/GB." }
  ],
  edges: [
    { from: "user", to: "app", label: "open page", curve: -40 },
    { from: "app",  to: "s3",  label: "GET (cross-region)", curve: -50 },
    { from: "s3",   to: "app", label: "1–2 MB back · $0.02/GB", curve: 50 },
    { from: "app",  to: "user", label: "page", curve: 40 }
  ],
  steps: [
    { edge: 0, text: "A user in Mumbai opens a report" },
    { edge: 1, text: "The app asks a bucket ~12,000 km away (~193 ms per round trip)" },
    { edge: 2, text: "The whole file travels back across the ocean, billed per GB" },
    { edge: 3, text: "Only then does the user see the page: 576 ms median in my test" }
  ],
  outro: "Repeat it for every view, every user, every day. Nothing is remembered."
};
