const DIAGRAM = {
  theme: "dark",
  kicker: "Failing over",
  title: "Two ways traffic reaches the replica",
  subtitle: "Hosted login pages can fail over by themselves. Apps that call the Cognito API pick the Region in code.",
  watermark: "",
  height: 470,
  groups: [
    { label: "Managed login / OAuth", x: 10, y: 30, w: 1270, h: 190 },
    { label: "API / SDK sign-in", x: 10, y: 250, w: 1270, h: 190, tone: "good" }
  ],
  nodes: [
    { id: "web", label: "Browser", sub: "auth.myapp.com", icon: "🌐", cat: "client", x: 130, y: 125, w: 210, info: "Uses the hosted sign-in pages on your custom domain." },
    { id: "hc", label: "Route 53 health check", sub: "On the primary", icon: "R53", cat: "network", x: 470, y: 125, w: 260, info: "UpdateUserPoolDomain → Routing.Failover: SecondaryRegion + PrimaryRoute53HealthCheckId." },
    { id: "auto", label: "Cognito switches", sub: "Serves from Hyderabad", icon: "🔀", cat: "security", x: 840, y: 125, w: 250, info: "When the check is unhealthy, the same domain is served by the replica. It switches back when healthy." },
    { id: "app", label: "Mobile / backend", sub: "InitiateAuth via SDK", icon: "📱", cat: "client", x: 130, y: 345, w: 210, info: "Calls cognito-idp.<region>.amazonaws.com directly." },
    { id: "try", label: "Try Mumbai", sub: "2 s timeout", icon: "⏱️", cat: "compute", x: 470, y: 345, w: 260, info: "Short connect timeout, then fall back." },
    { id: "fb", label: "Fall back to Hyderabad", sub: "Signed in in 5.2–5.6 s", icon: "↪️", cat: "storage", x: 840, y: 345, w: 280, info: "Measured with the Mumbai endpoint black-holed. Normal sign-in took 1.6–2.4 s from the same laptop." }
  ],
  edges: [
    { from: "web", to: "hc", label: "", side: "h" },
    { from: "hc", to: "auto", label: "unhealthy", side: "h" },
    { from: "app", to: "try", label: "", side: "h" },
    { from: "try", to: "fb", label: "timeout", side: "h" }
  ],
  steps: [
    { edges: [0, 1], text: "Managed login: a Route 53 health check flips the custom domain to the replica" },
    { edges: [2, 3], text: "SDK apps: try the primary Region briefly, then call the replica" }
  ],
  outro: "Either way, the tokens look the same: one issuer, one set of keys."
};
