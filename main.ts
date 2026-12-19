import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry = generateEntry();

// The bounty is a single line: reject embedded line breaks as well as
// anything outside the 1-160 character limit.
if (
  typeof entry !== "string" ||
  entry.length < 1 ||
  entry.length > 160 ||
  /[\r\n]/.test(entry)
) {
  throw new Error(
    `Entry must be 1-160 characters, got ${typeof entry === "string" ? entry.length : typeof entry}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
