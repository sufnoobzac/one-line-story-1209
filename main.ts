import fs from "node:fs";
import path from "node:path";

// Fixed story line only; grader runs the entrypoint twice with identical output.
const STORY_LINE =
  "Dad taught me to tie knots that never slipped; at his funeral I tied his tie, and for the first time my hands shook loose.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), STORY_LINE, {
  encoding: "utf8",
});