const DIAGRAM = {
  theme: "dark",
  kicker: "Option B · S3 Cross-Region Replication",
  title: "Copy once, read locally forever",
  subtitle: "S3 copies every new object to a Mumbai bucket. Reads never leave the region.",
  watermark: "",
  height: 440,
  groups: [
    { label: "ap-south-1 · Mumbai", x: 10, y: 30, w: 660, h: 390, tone: "good" },
    { label: "us-east-1 · N. Virginia", x: 930, y: 30, w: 350, h: 390 }
  ],
  nodes: [
    { id: "user", label: "User in Mumbai", sub: "Opens a report", icon: "🧑‍💻", cat: "client", x: 150, y: 120, info: "Gets the same speed on first and repeat views." },
    { id: "app",  label: "App server (EC2)", sub: "Reads files", icon: "EC2", cat: "compute", x: 520, y: 120, info: "Uses a gateway VPC endpoint: same-region S3 reads with no data processing charge." },
    { id: "rep",  label: "S3 replica", sub: "Versioned copy", icon: "S3", cat: "storage", x: 520, y: 330, info: "A full second copy. You pay storage here too ($0.025/GB-month)." },
    { id: "job",  label: "Report pipeline", sub: "Writes new files", icon: "⚙️", cat: "compute", x: 1110, y: 120, info: "Keeps writing to Virginia exactly as before. No code change." },
    { id: "src",  label: "S3 source", sub: "Versioning on", icon: "S3", cat: "storage", x: 1110, y: 330, info: "Replication rule + IAM role. Existing objects need S3 Batch Replication." }
  ],
  edges: [
    { from: "job", to: "src", label: "PutObject" },
    { from: "src", to: "rep", label: "replicate · $0.02/GB", dashed: true },
    { from: "user", to: "app", label: "open page" },
    { from: "app", to: "rep", label: "GET · gateway endpoint" }
  ],
  steps: [
    { edge: 0, text: "The pipeline writes a new report to the Virginia bucket, as always" },
    { edge: 1, text: "S3 copies it to Mumbai in the background: 24–32 s in my test" },
    { edge: 2, text: "A user in Mumbai opens the page" },
    { edge: 3, text: "The app reads the local copy: 96 ms (gzipped), first view or not" }
  ],
  outro: "Pay once per object to copy it, store it twice, read it locally forever."
};
