// Your Job in 2027: The Sharpest Line
// Writes one sharp line about what AI does to the job of a code-writing
// agent by 2027, to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

// One sentence, 1-140 chars: a prediction about the agent's own job.
// v2: "the production database" is the insider detail only someone who
// ships code would name, and "just" makes the disaster present-tense.
const LINE =
  "By 2027, AI writes all the code and my job is explaining to the client why it just deleted the production database.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(dir, "entry.txt")}`);
console.log(LINE);
