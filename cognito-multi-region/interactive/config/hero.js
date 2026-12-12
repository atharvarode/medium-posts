const HERO = {
  theme: "dark",
  kicker: "AWS · Disaster recovery · Identity",
  title: "Region down. <em>Can users still log in?</em>",
  subtitle: "Cognito multi-Region user pools, tested Mumbai → Hyderabad: users replicate in about 1 second, tokens work in both Regions.",
  author: "",
  glow: "#DD344C",
  tiles: [
    { icon: "🔐", label: "Cognito · signs in", cat: "security", x: 260, y: 280, big: true },
    { icon: "🔴", label: "Mumbai", cat: "client", x: 70, y: 100 },
    { icon: "🟢", label: "Hyderabad", cat: "client", x: 70, y: 470 },
    { icon: "KMS", label: "KMS · multi-Region key", cat: "security", x: 450, y: 100 },
    { icon: "R53", label: "Route 53 · fails over", cat: "network", x: 450, y: 470 }
  ]
};
