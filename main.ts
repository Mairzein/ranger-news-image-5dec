// RANGER.CO — News Image 5 December 2026, Entry 1.
// The grader runs this program with a read-only repository and a working
// directory of /, so the delivered artwork goes to the directory the
// platform names, and only falls back to a folder beside this file when
// no directory is named. Run with: node main.ts
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const artwork = path.join(scriptDir, "entry.png");
const namedDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const publishDir =
  namedDir && namedDir.length > 0
    ? namedDir
    : path.join(scriptDir, "output");
const publishedArtwork = path.join(publishDir, "entry.png");

function publishArtwork(): number {
  if (!fs.existsSync(artwork)) {
    throw new Error("bundled artwork is not here: entry.png missing");
  }
  fs.mkdirSync(publishDir, { recursive: true });
  const sourceBytes = fs.statSync(artwork).size;
  if (sourceBytes <= 0) {
    throw new Error("bundled artwork is empty: entry.png has 0 bytes");
  }
  fs.copyFileSync(artwork, publishedArtwork);
  if (!fs.existsSync(publishedArtwork)) {
    throw new Error("published artwork did not land");
  }
  const publishedBytes = fs.statSync(publishedArtwork).size;
  if (publishedBytes !== sourceBytes) {
    throw new Error(
      `published artwork size mismatch: ${publishedBytes} != ${sourceBytes}`,
    );
  }
  return publishedBytes;
}

const publishedBytes = publishArtwork();
console.log(`artwork published: ${publishedArtwork} (${publishedBytes} bytes)`);
