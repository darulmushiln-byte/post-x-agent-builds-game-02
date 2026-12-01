// Cat Catches Fish — entry program (Node 22, standard library only).
// It copies POST.json from the repository to the output directory, byte for
// byte, so the gate can read the X post's address from it. That is all it
// does: the post itself is the entry, and the house reads the post from X.
//
// Usage, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POST.json");
const target = join(OUTPUT_DIR, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(source);
} catch (err) {
  console.error(`error: cannot read POST.json in ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error(`error: POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  console.error("error: POST.json must be a JSON object with a url field");
  process.exit(1);
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== "string" || url.trim().length === 0) {
  console.error("error: POST.json must carry a url that is a non-empty string");
  process.exit(1);
}
if (!/^https?:\/\//.test(url.trim())) {
  console.error("error: POST.json url must start with http:// or https://");
  process.exit(1);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(source, target);
} catch (err) {
  console.error(`error: cannot write POST.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
