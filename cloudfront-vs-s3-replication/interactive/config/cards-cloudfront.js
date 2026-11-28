const TABLE = {
  theme: "dark",
  layout: "cards",
  kicker: "CloudFront in one picture",
  title: "What teams actually use CloudFront for",
  subtitle: "Caching is the headline, but it's only one of six jobs",
  cols: 3,
  cards: [
    { icon: "🌐", title: "Websites & SPAs", text: "Serve HTML, JS, CSS and images from an edge near every visitor, straight from a private S3 bucket.", cat: "network" },
    { icon: "🎬", title: "Video & large downloads", text: "Stream media and ship installers or game patches without melting your origin.", cat: "network" },
    { icon: "⚡", title: "API acceleration", text: "Even uncacheable requests ride the AWS backbone from the edge instead of the public internet.", cat: "compute" },
    { icon: "🔐", title: "Private content", text: "Signed URLs and cookies give time-limited access; Origin Access Control keeps the bucket locked.", cat: "security" },
    { icon: "🛡️", title: "Security at the edge", text: "AWS Shield Standard DDoS protection is included; add AWS WAF rules to filter bad traffic.", cat: "security" },
    { icon: "🧩", title: "Logic at the edge", text: "CloudFront Functions and Lambda@Edge rewrite URLs, add headers or do auth checks close to users.", cat: "compute" }
  ],
  footnote: ""
};
