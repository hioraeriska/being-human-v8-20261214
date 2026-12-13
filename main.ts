// One-line product review of being human.
// The joke is built in two beats: a painstakingly drafted office phrase,
// then a sibling who answers it in snack form and destroys the evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const setup = "Drafted 'per my last email' for 17 minutes, sent it to my sister,";
const punch = "who replied 'per my last snack' and ate the evidence";
const rating = "★★★★★";

const review = `${setup} ${punch} ${rating}`;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
