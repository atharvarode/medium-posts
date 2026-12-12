const TABLE = {
  theme: "dark",
  layout: "bars",
  kicker: "Measured",
  title: "How fast does Hyderabad see a change?",
  subtitle: "Seconds from the write in Mumbai until the replica returns it (polling every 0.25 s)",
  bars: { unit: "s", max: 1.5, groups: [
    { label: "Mumbai → Hyderabad", note: "seconds", items: [
      { label: "MFA (TOTP) enrolment", sub: "settings visible", value: 0.09, display: "0.09 s", cat: "security", tone: "win" },
      { label: "Password change", sub: "new password works", value: 0.27, display: "0.27 s", cat: "security", tone: "win" },
      { label: "New user", sub: "median of 5 (0.14–1.38)", value: 0.93, display: "0.93 s", cat: "management" },
      { label: "Attribute change", sub: "profile field", value: 1.23, display: "1.23 s", cat: "network" }
    ] }
  ] },
  footnote: "Cognito Essentials, Mumbai → Hyderabad, 12 Dec 2026. Right after a password change, the old password was already rejected in Hyderabad."
};
