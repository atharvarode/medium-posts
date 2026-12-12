const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "When is it worth it?",
  title: "Use it when sign-in is on your recovery path",
  subtitle: "It protects logins, not sign-ups. Match it to the DR plan of the rest of your stack.",
  cols: 4,
  cards: [
    { icon: "🏥", title: "Your app already has a DR Region", text: "Database or servers fail over (like the DRS setup in my last post). Without this, users can't log in to the recovered stack.", cat: "storage" },
    { icon: "⏱️", title: "Tight RTO for logins", text: "Existing users must keep signing in during a Regional outage: banking, healthcare, internal tools.", cat: "network" },
    { icon: "⚠️", title: "Think twice if…", text: "Most users rely on TOTP MFA, sign-up during an outage matters, or you're on the Lite tier.", cat: "security" },
    { icon: "🚫", title: "Not needed if…", text: "The rest of your app is single-Region anyway. A replica of the login alone buys nothing.", cat: "client" }
  ],
  footnote: ""
};
