import { mkdirSync, writeFileSync } from "node:fs";

// The whole codebase is one file, one sentence, one LICENSE, and a
// freshness.json swearing it was born at drand round 34587208 —
// a vibe check about a vibe check.
const line =
  "This codebase is one TypeScript file whose entire personality is a single sentence, a LICENSE, and a freshness.json proving it was born at drand round 34587208.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
