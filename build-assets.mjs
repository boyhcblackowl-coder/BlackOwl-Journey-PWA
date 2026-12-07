import { mkdirSync, copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, "dist");
mkdirSync(output, { recursive: true });
const files = ["index.html","config.js","manifest.webmanifest","sw.js","icon-192.png","icon-512.png","_headers","blackowl-logo.svg"];
for (const file of files) copyFileSync(join(root,file),join(output,file));
console.log("JOURNEY: staged " + files.length + " public assets.");
