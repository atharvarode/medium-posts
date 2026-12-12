const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "During a failover",
  title: "What the replica does, and doesn't",
  subtitle: "Tested against the ACTIVE replica in Hyderabad, except where marked (docs)",
  columns: ["Action", "On the replica", "What I saw"],
  highlightCol: 1,
  rows: [
    ["Sign in (password)", "✅ Works", "Tokens issued, same issuer and key as Mumbai"],
    ["Refresh a session", "✅ Works", "A Mumbai refresh token worked in Hyderabad"],
    ["Use a Mumbai token", "✅ Works", "GetUser in Hyderabad accepted it"],
    ["Sign up / admin create user", "❌ Refused", "OperationNotEnabledException"],
    ["Forgot / change / set password", "❌ Refused", "OperationNotEnabledException"],
    ["Update profile attributes", "❌ Refused", "OperationNotEnabledException"],
    ["Users with TOTP MFA", "❌ Can't sign in", "\"must authenticate with TOTP… not enabled… in this region\""],
    ["Passkeys · first-time federated users", "❌ Don't work", "(docs) different domain / must have signed in to primary first"],
    ["Failed-login lockout counters", "⚠️ Not shared", "(docs) each Region counts separately"]
  ],
  footnote: "Every refused call returned: \"This operation is not enabled in this region for this User Pool\"."
};
