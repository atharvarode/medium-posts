const DIAGRAM = {
  theme: "dark",
  kicker: "SQS · the ticket rail",
  title: "Messages wait until a worker is ready",
  subtitle: "The sender drops the order and moves on. Workers pull at their own pace.",
  watermark: "",
  height: 460,
  groups: [{ label: "Amazon SQS", x: 440, y: 30, w: 360, h: 400, tone: "good" }],
  nodes: [
    { id: "order", label: "Order service", sub: "SendMessage", icon: "EC2", cat: "compute", x: 160, y: 150, info: "Returns to the customer as soon as SQS accepts the message (a few ms)." },
    { id: "q",     label: "rider-orders", sub: "Standard queue", icon: "SQS", cat: "integration", x: 620, y: 150, info: "Stores messages up to 14 days. A received message is hidden for the visibility timeout, then reappears if not deleted." },
    { id: "dlq",   label: "rider-orders-dlq", sub: "Dead-letter queue", icon: "SQS", cat: "security", x: 620, y: 350, info: "Messages that failed maxReceiveCount times land here for inspection and redrive." },
    { id: "worker",label: "Rider service", sub: "Polls in batches of 10", icon: "λ", cat: "compute", x: 1100, y: 150, info: "Lambda or containers. Pulls when ready, deletes the message when done." }
  ],
  edges: [
    { from: "order", to: "q", label: "order #42", curve: -40 },
    { from: "worker", to: "q", label: "ReceiveMessage", curve: -40 },
    { from: "q", to: "worker", label: "order #42", curve: 40 },
    { from: "q", to: "dlq", label: "failed 3×", side: "v", curve: 0, dashed: true }
  ],
  steps: [
    { edge: 0, text: "The order service drops order #42 on the queue and answers the customer right away" },
    { edge: 1, text: "Whenever it's ready, the rider service asks for work (long polling)" },
    { edge: 2, text: "It gets the message, assigns a rider, then deletes the message" },
    { edge: 3, text: "If processing keeps failing, the message moves to a dead-letter queue instead of being lost" }
  ],
  outro: "Spikes become a longer queue, not an outage."
};
