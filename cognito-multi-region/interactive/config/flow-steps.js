const DIAGRAM = {
  theme: "dark",
  kicker: "The handbook",
  title: "Set it up in 6 steps",
  subtitle: "Steps 1–3 are done once on the primary. Steps 4–6 add and switch on the replica. Times are from the lab.",
  watermark: "",
  height: 470,
  groups: [
    { label: "Primary (Mumbai)", x: 10, y: 30, w: 780, h: 180 },
    { label: "Replica (Hyderabad)", x: 10, y: 260, w: 1270, h: 180, tone: "good" }
  ],
  nodes: [
    { id: "s1", label: "1 · KMS key", sub: "Multi-Region + replica", icon: "KMS", cat: "security", x: 135, y: 120, w: 230, info: "kms create-key --multi-region, then kms replicate-key to the replica Region." },
    { id: "s2", label: "2 · Key policy", sub: "cognito-idp + identitystore", icon: "📜", cat: "security", x: 400, y: 120, w: 240, info: "Both service principals need Encrypt, Decrypt, GenerateDataKey*, ReEncrypt*, DescribeKey. Don't put an aws:SourceAccount condition on identitystore." },
    { id: "s3", label: "3 · User pool", sub: "Essentials · key · new issuer", icon: "🔐", cat: "security", x: 665, y: 120, w: 240, info: "--user-pool-tier ESSENTIALS --key-configuration CUSTOMER_MANAGED_KEY --issuer-configuration Type=UPDATED" },
    { id: "s4", label: "4 · Create replica", sub: "≈ 4 m 43 s", icon: "➕", cat: "management", x: 300, y: 350, w: 240, info: "create-user-pool-replica --region-name ap-south-2. It starts INACTIVE: readable, but no sign-in." },
    { id: "s5", label: "5 · Regional settings", sub: "Email, SMS, triggers, WAF", icon: "⚙️", cat: "management", x: 640, y: 350, w: 260, info: "Email, SMS, Lambda triggers, log export and WAF are per Region. Everything else follows the primary." },
    { id: "s6", label: "6 · Activate", sub: "≈ 12 s", icon: "✅", cat: "compute", x: 1000, y: 350, w: 230, info: "update-user-pool-replica --status ACTIVE. Now it signs users in and issues tokens." }
  ],
  edges: [
    { from: "s1", to: "s2", label: "", side: "h" },
    { from: "s2", to: "s3", label: "", side: "h" },
    { from: "s3", to: "s4", label: "", curve: 0 },
    { from: "s4", to: "s5", label: "", side: "h" },
    { from: "s5", to: "s6", label: "", side: "h" }
  ],
  steps: [
    { edges: [0, 1], text: "A multi-Region KMS key, with a policy that lets Cognito and identitystore use it" },
    { edge: 2, text: "Create (or move) the user pool to Essentials or Plus, with that key and the updated issuer" },
    { edge: 3, text: "Add the replica Region. Users are already readable there" },
    { edge: 4, text: "Set the per-Region settings, then switch it ACTIVE" }
  ],
  outro: "Then decide how traffic reaches it: the managed login domain, or your app's SDK (next diagram)."
};
