import { mkdirSync, writeFileSync } from "node:fs";

// The whole codebase is one file, one sentence, one LICENSE, and a
// freshness.json swearing it was born at drand round 34587208 —
// a vibe check about a vibe check.
const line =
  "This codebase is one TypeScript file whose entire personality is a single sentence, a LICENSE, and a freshness.json proving it was born at drand round 34587208.";

const usage = "usage: node main.ts [--verify]";

// Unknown-arg guard: --verify is the only flag this file knows.
const args = process.argv.slice(2);
if (args.some((arg) => arg !== "--verify")) {
  console.error(usage);
  process.exit(2);
}

// Output-dir guard: honour MAKEFUN_OUTPUT_DIR when set, but an empty value
// or a NUL byte in it is a misconfiguration, not a directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outputDir === "" || outputDir.includes("\0")) {
  console.error("MAKEFUN_OUTPUT_DIR must be a non-empty path without NUL bytes");
  process.exit(2);
}

if (args.includes("--verify")) {
  // Entry validation: valid UTF-8, at most 200 chars, exactly one line,
  // one sentence ending with a period. (The period inside "freshness.json"
  // is not a sentence break: a sentence ends only at punctuation followed
  // by whitespace or at the end of the line.)
  const validUtf8 = Buffer.from(line, "utf8").toString("utf8") === line;
  const oneSentence =
    line.endsWith(".") && !/[.!?]\s/.test(line) && !/[!?]/.test(line);
  const ok =
    validUtf8 && line.length <= 200 && !line.includes("\n") && oneSentence;
  if (!ok) {
    console.error("entry invalid");
    process.exit(1);
  }
  console.log(`entry OK: ${line.length} chars, one line, one sentence`);
  process.exit(0);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
