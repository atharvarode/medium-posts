const DIAGRAM = {
  theme: "dark",
  kicker: "SNS · the loudspeaker",
  title: "Publish once, every subscriber gets a copy",
  subtitle: "SNS pushes each message to all subscribers at the same time. It doesn't store anything.",
  watermark: "",
  height: 460,
  groups: [],
  nodes: [
    { id: "order", label: "Order service", sub: "Publish", icon: "EC2", cat: "compute", x: 160, y: 230, info: "Publishes 'order placed' once. Doesn't know who is listening." },
    { id: "topic", label: "orders", sub: "SNS topic", icon: "SNS", cat: "integration", x: 580, y: 230, info: "Fans out to SQS, Lambda, HTTP, email, SMS. Filter policies decide who gets what." },
    { id: "rider", label: "Rider queue", sub: "SQS · filter city=Mumbai", icon: "SQS", cat: "integration", x: 1080, y: 70, info: "Receives only Mumbai orders thanks to a filter policy." },
    { id: "sms",   label: "Notify customer", sub: "Lambda", icon: "λ", cat: "compute", x: 1080, y: 230, info: "Sends the SMS. If it's slow, nobody else waits." },
    { id: "stats", label: "Analytics", sub: "Firehose → S3", icon: "📊", cat: "analytics", x: 1080, y: 390, info: "Gets every order for reporting." }
  ],
  edges: [
    { from: "order", to: "topic", label: "order placed", curve: -30 },
    { from: "topic", to: "rider", label: "", curve: 0 },
    { from: "topic", to: "sms", label: "", curve: 0 },
    { from: "topic", to: "stats", label: "", curve: 0 }
  ],
  steps: [
    { edge: 0, text: "The order service publishes 'order placed' once" },
    { edges: [1, 2, 3], text: "SNS pushes a copy to every subscriber, at the same time" },
    { edge: 1, text: "Filter policies trim the list: the rider queue only gets Mumbai orders" }
  ],
  outro: "New consumer? Add a subscription. The publisher never changes."
};
