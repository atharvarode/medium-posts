const TABLE = {
  theme: "dark",
  layout: "table",
  kicker: "Does page size matter?",
  title: "Bigger pages, bigger gaps",
  subtitle: "Median download time by page size. CloudFront shows first view / repeat view.",
  columns: ["Page size", "S3 Virginia direct", "CloudFront original", "CloudFront gzipped", "Mumbai plain", "Mumbai gzipped"],
  highlightCol: -1,
  nowrap: true,
  rows: [
    ["Small · 32 KB", "420 ms", "846 / 13 ms", "668 / 15 ms", "169 ms", "87 ms"],
    ["Medium · 420 KB", "491 ms", "1,436 / 15 ms", "706 / 15 ms", "142 ms", "79 ms"],
    ["Large · 1.85 MB", "1,123 ms", "1,801 / 23 ms", "1,076 / 19 ms", "275 ms", "140 ms"]
  ],
  footnote: "Medians across 30 real HTML pages. Biggest single page (6.6 MB): CloudFront first view went from 2,254 ms to 1,281 ms once stored gzipped."
};
