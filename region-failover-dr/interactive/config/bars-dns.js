const TABLE = {
  theme: "dark",
  layout: "bars",
  kicker: "Moving the name",
  title: "How fast did clients follow the switch?",
  subtitle: "Seconds from 'Hyderabad is ready' to the app resolving the new IP (observer checking every 2 s)",
  bars: { unit: "s", max: 140, groups: [
    { label: "Measured", note: "seconds", items: [
      { label: "ARC Region switch", sub: "from the DNS step starting", value: 48, cat: "management", tone: "win" },
      { label: "ARC routing control", sub: "from flipping the switches", value: 61, cat: "management" },
      { label: "Route 53 health checks", sub: "from the DB answering", value: 136, cat: "network", tone: "lose" }
    ] }
  ] },
  footnote: "Route 53 waits for 2 healthy one-minute data points before it trusts Hyderabad. Routing control API calls took 15.5 s of the 61 s."
};
