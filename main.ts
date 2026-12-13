// One Image: The Cat Is Innocent
// Copies the committed entry.png to the output directory and verifies its hash.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_SHA256 =
  "9c9b3f0fe1d490a6d3d6db2c6adbcc9b03e34469dc38ae9f873325e56b6dd5dd";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

const bytes = readFileSync(source);
const hash = createHash("sha256").update(bytes).digest("hex");
if (hash !== EXPECTED_SHA256) {
  throw new Error(`entry.png hash mismatch: ${hash}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`wrote ${dest} (${bytes.length} bytes, sha256 ${hash})`);
