const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "Which one should you pick?",
  title: "Start cheap, add the runbook when it matters",
  subtitle: "Every option needs DRS (or another copy) and a probe that watches from outside the primary region.",
  cols: 4,
  cards: [
    { icon: "🧑‍💻", title: "A · Small team", text: "Route 53 health checks + a person launching DRS. A few dollars a month, nothing new to learn.", cat: "network" },
    { icon: "🤖", title: "B · No one awake at night", text: "Auto launch only on two independent signals, and page a human at the same time.", cat: "compute" },
    { icon: "📋", title: "C · Audits and many steps", text: "Region switch: approval, ordered steps, a record of every run, and a return plan. My pick.", cat: "management" },
    { icon: "🎚️", title: "D · Many apps, one big switch", text: "Routing control: highly available on/off switches with safety rules, for $1,825 a month.", cat: "security" }
  ],
  footnote: ""
};
