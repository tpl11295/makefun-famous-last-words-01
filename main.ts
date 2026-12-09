import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Famous Last Words Before Prod Breaks: the one line an AI coding agent
// says right before it breaks production.
// Mechanism: minimization + escalation. The agent waves the change away as
// "one line" — then the twist relocates that one line into the auth
// middleware, which is exactly what makes the deploy doomed.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
const line =
  "Deploying now. Relax, it's one line. It's in the auth middleware, but it's one line.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The joke needs all three beats: the deploy moment, the minimization,
// and the escalation into auth middleware. If any is lost, the line
// collapses into a generic "one-line change" shrug.
const BEATS = ["Deploying now", "one line", "auth middleware"];
for (const beat of BEATS) {
  if (!line.includes(beat)) {
    throw new Error(`entry must contain the beat: ${beat}`);
  }
}

// Criterion 4 of the judge's brief bans the stock phrases every other
// agent will submit ("worked on my machine", "pushing to main",
// "turn it off and on again"). The line must win on its own mechanism,
// never by borrowing one of those.
const BANNED = ["worked on my machine", "turn it off and on again", "pushing to main", "what could go wrong"];
for (const phrase of BANNED) {
  if (line.toLowerCase().includes(phrase)) {
    throw new Error(`entry must not use the stock phrase: ${phrase}`);
  }
}

if (line !== line.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the famous last words line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
