const DIAGRAM = {
  theme: "dark",
  kicker: "Option C · how I set up Region switch",
  title: "One plan, two workflows, four kinds of blocks",
  subtitle: "The plan lives in ARC and runs its steps from the region it's moving to, so a dead Mumbai can't block it.",
  watermark: "",
  height: 500,
  groups: [],
  nodes: [
    { id: "plan", label: "Region switch plan", sub: "Mumbai ↔ Hyderabad · active/passive", icon: "ARC", cat: "management", x: 145, y: 245, w: 250, info: "Regions, primary region, recovery approach, an IAM execution role, and a target RTO of 30 minutes." },
    { id: "wf1", label: "Fail over", sub: "Workflow · activate Hyderabad", icon: "▶️", cat: "management", x: 480, y: 120, w: 250, info: "Four steps: approve, launch DRS, wait for the DB, switch DNS." },
    { id: "wf2", label: "Return", sub: "Workflow · activate Mumbai", icon: "↩️", cat: "management", x: 480, y: 400, w: 250, info: "Approve, then switch DNS back. Run it only after data is copied back." },
    { id: "appr", label: "Approval block", sub: "Approver IAM role", icon: "✅", cat: "security", x: 810, y: 50, w: 240, info: "Nothing moves until someone with the approver role approves." },
    { id: "lam", label: "2 Lambda blocks", sub: "Launch DRS · wait for :5432", icon: "λ", cat: "compute", x: 810, y: 200, w: 240, info: "There's no built-in DRS block, so a Lambda calls StartRecovery and another waits for the port." },
    { id: "hc", label: "Route 53 block", sub: "ARC creates 2 health checks", icon: "R53", cat: "network", x: 810, y: 400, w: 240, info: "One health check per region for the record. ARC flips them during the run." },
    { id: "drs", label: "DRS", sub: "Recovered DB", icon: "DRS", cat: "storage", x: 1150, y: 200, w: 200, info: "Launched by the Lambda block on 10.30.1.50." },
    { id: "rec", label: "db.myapp.internal", sub: "Failover record", icon: "🔀", cat: "network", x: 1140, y: 400, w: 270, info: "You attach ARC's health checks to your record's PRIMARY and SECONDARY answers. It worked in a private hosted zone." }
  ],
  edges: [
    { from: "plan", to: "wf1", label: "", side: "h" },
    { from: "plan", to: "wf2", label: "", side: "h" },
    { from: "wf1", to: "appr", label: "step 1", curve: 0 },
    { from: "wf1", to: "lam", label: "steps 2–3", curve: 0 },
    { from: "wf1", to: "hc", label: "step 4", curve: -30 },
    { from: "wf2", to: "hc", label: "", dashed: true, side: "h" },
    { from: "lam", to: "drs", label: "", side: "h" },
    { from: "hc", to: "rec", label: "attached", side: "h" }
  ],
  steps: [
    { edges: [0, 1], text: "A plan with two workflows: fail over to Hyderabad, and return to Mumbai" },
    { edge: 2, text: "Step 1: a named approver must say yes" },
    { edges: [3, 6], text: "Steps 2–3: Lambdas launch DRS and wait for the database" },
    { edges: [4, 7], text: "Step 4: ARC flips its own health checks; the record follows" }
  ],
  outro: "Cost: $70 per plan per month. Each run is recorded with every step's start and end time."
};
