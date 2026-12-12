const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "TL;DR",
  title: "Cognito multi-Region: the cheat-sheet",
  subtitle: "Screenshot this one",
  cols: 4,
  cards: [
    { icon: "🔐", title: "One directory, two Regions", text: "Same pool ID, issuer and keys. Changes replicate in about 1 second.", cat: "security" },
    { icon: "🛠️", title: "6 steps", text: "Multi-Region KMS key → policy → Essentials pool → replica (4 m 43 s) → settings → ACTIVE (12 s).", cat: "management" },
    { icon: "✅", title: "Works on the replica", text: "Sign-in, refresh, tokens from either Region. Users stay logged in.", cat: "storage" },
    { icon: "❌", title: "Doesn't", text: "Sign-up, password reset, profile updates, TOTP MFA users, passkeys.", cat: "client" }
  ],
  footnote: "Measured Mumbai → Hyderabad, December 2026"
};
