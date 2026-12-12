const HERO = {
  theme: "dark",
  kicker: "AWS · Disaster recovery",
  title: "Region down. <em>Now what?</em>",
  subtitle: "A real cross-region DR drill with DRS, Route 53 and ARC. Mumbai → Hyderabad: RTO 14 m 48 s, RPO 2.5 s.",
  author: "",
  glow: "#DD344C",
  tiles: [
    { icon: "DRS", label: "DRS · copies", cat: "storage", x: 260, y: 280, big: true },
    { icon: "R53", label: "Route 53 · points", cat: "network", x: 450, y: 100 },
    { icon: "ARC", label: "ARC · switches", cat: "management", x: 450, y: 470 },
    { icon: "🔴", label: "Mumbai", cat: "client", x: 70, y: 100 },
    { icon: "🟢", label: "Hyderabad", cat: "client", x: 70, y: 470 }
  ]
};
