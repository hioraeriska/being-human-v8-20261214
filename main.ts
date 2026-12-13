// One-line review of being human, assembled from its two comic beats.
// Beat one is the over-polished office phrase; beat two is the sister
// answering in snack terms and then removing the proof.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const drafted = "Drafted 'per my last email' for 17 minutes,";
const sent = "sent it to my sister,";
const answered = "who replied 'per my last snack'";
const vanished = "and ate the evidence";
const stars = "★★★★★";

const review = [drafted, sent, answered, vanished, stars].join(" ");

// Guard the one-liner shape: a single line, the closing five-star
// rating, and a length that stays punchy rather than rambling.
const wordCount = review.split(" ").length;
if (review.includes("\n") || !review.endsWith(stars)) {
  throw new Error("review must be one line ending in the star rating");
}
if (wordCount !== 24 || review.length !== 124) {
  throw new Error(`unexpected review shape: ${wordCount} words, ${review.length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
void here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
