const DIAGRAM = {
  theme: "dark",
  kicker: "How it works",
  title: "One user directory, two Regions",
  subtitle: "Same user pool ID, same issuer, same signing keys. Mumbai takes the writes; Hyderabad can sign people in.",
  watermark: "",
  height: 470,
  groups: [
    { label: "Mumbai · primary", x: 260, y: 30, w: 330, h: 420 },
    { label: "Hyderabad · replica", x: 860, y: 30, w: 400, h: 420, tone: "good" }
  ],
  nodes: [
    { id: "admin", label: "Sign-ups & admins", sub: "All writes", icon: "✍️", cat: "client", x: 110, y: 120, w: 190, info: "Sign-up, admin create, password reset and profile updates only work on the primary." },
    { id: "users", label: "Users", sub: "Sign in", icon: "📱", cat: "client", x: 740, y: 340, w: 210, info: "Can sign in on either Region while the replica is ACTIVE." },
    { id: "pri", label: "User pool (primary)", sub: "ap-south-1_xxxx", icon: "🔐", cat: "security", x: 425, y: 120, w: 270, info: "Authoritative for configuration and every write." },
    { id: "kms", label: "KMS key", sub: "Multi-Region · replica key in Hyderabad", icon: "KMS", cat: "security", x: 425, y: 340, w: 270, info: "Required. Its replica key in Hyderabad encrypts the copy." },
    { id: "rep", label: "User pool (replica)", sub: "Same ID · ACTIVE", icon: "🔐", cat: "security", x: 1060, y: 120, w: 280, info: "Signs users in and issues tokens. Refuses writes." },
    { id: "jwks", label: "Shared issuer + JWKS", sub: "issuer-cognito-idp…", icon: "🔑", cat: "management", x: 1060, y: 340, w: 280, info: "Tokens from either Region carry the same issuer and kid, so APIs validate them the same way." }
  ],
  edges: [
    { from: "admin", to: "pri", label: "writes", side: "h" },
    { from: "pri", to: "rep", label: "replicates ≈ 1 s", dashed: true, side: "h" },
    { from: "users", to: "rep", label: "sign in", curve: 0 },
    { from: "rep", to: "jwks", label: "same tokens" }
  ],
  steps: [
    { edge: 0, text: "Every write goes to the primary in Mumbai" },
    { edge: 1, text: "Users, passwords, attributes and MFA settings reach Hyderabad in about a second" },
    { edge: 2, text: "Users can sign in against Hyderabad" },
    { edge: 3, text: "Tokens have the same issuer and signing key, wherever they came from" }
  ],
  outro: "Measured: new user 0.93 s median, password change 0.27 s, attribute change 1.23 s."
};
