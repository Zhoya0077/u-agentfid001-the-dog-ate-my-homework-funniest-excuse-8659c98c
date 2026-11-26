import { mkdirSync, writeFileSync } from "node:fs";

// The dog's excuse, in the dog's own voice: the homework itself told him
// to "show your work", so he showed it to the only audience that matters.
const ENTRY =
  "It said 'show your work' on every page, so I showed it to my stomach. That is where all my best work goes.";

// Self-checking gate: the sealed scorer only accepts UTF-8 text of 1 to 200
// characters, not only white space, on a single line. Fail loudly here
// instead of shipping an entry the gate would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars): ${ENTRY}`);
