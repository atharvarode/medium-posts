const DIAGRAM = {
  theme: "dark",
  kicker: "Route 53 · moving the name",
  title: "How the failover record picks an answer",
  subtitle: "One name, two answers, two health checks. Each health check is driven by a CloudWatch alarm on the probe.",
  watermark: "",
  height: 470,
  groups: [],
  nodes: [
    { id: "app", label: "Your app", sub: "db.myapp.internal", icon: "📱", cat: "client", x: 135, y: 235, w: 230, info: "Resolves the name through the VPC resolver. TTL is 30 seconds." },
    { id: "r53", label: "Failover record", sub: "Private hosted zone", icon: "R53", cat: "network", x: 430, y: 235, w: 230, info: "Two A records with the same name: PRIMARY (Mumbai) and SECONDARY (Hyderabad)." },
    { id: "hcm", label: "Mumbai healthy?", sub: "Alarm: probe from Hyderabad", icon: "❓", cat: "management", x: 760, y: 100, w: 240, info: "Unhealthy when the Hyderabad probe can't reach Mumbai for 3 minutes." },
    { id: "hch", label: "Hyderabad healthy?", sub: "Alarm: probe on 10.30.1.50", icon: "❓", cat: "management", x: 760, y: 370, w: 240, info: "Only healthy after DRS has launched the recovered database. No data counts as unhealthy." },
    { id: "m", label: "10.20.1.50", sub: "Mumbai", icon: "🏙️", cat: "compute", x: 1120, y: 100, w: 220, info: "Normal day, and also the answer when both checks are unhealthy." },
    { id: "h", label: "10.30.1.50", sub: "Hyderabad", icon: "🏙️", cat: "storage", x: 1120, y: 370, w: 220, info: "Only when Mumbai is unhealthy AND Hyderabad is healthy." }
  ],
  edges: [
    { from: "app", to: "r53", label: "query", side: "h" },
    { from: "r53", to: "hcm", label: "1st", curve: 0 },
    { from: "hcm", to: "m", label: "yes", side: "h" },
    { from: "r53", to: "hch", label: "else", curve: 0 },
    { from: "hch", to: "h", label: "yes", side: "h" }
  ],
  steps: [
    { edge: 0, text: "The app asks for db.myapp.internal" },
    { edges: [1, 2], text: "Mumbai healthy? Answer Mumbai" },
    { edges: [3, 4], text: "Mumbai unhealthy and Hyderabad healthy? Answer Hyderabad" }
  ],
  outro: "Both unhealthy? Route 53 still answers Mumbai, so a false alarm alone can't move traffic."
};
