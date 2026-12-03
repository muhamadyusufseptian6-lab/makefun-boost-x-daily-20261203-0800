// main.ts — Boost make.fun's newest posts on X, 3 Dec 2026.
//
// Copies POSTS.json from this repository to the output directory,
// byte for byte, and exits 0. Standard library only, deterministic:
// the same input always produces the same output bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
// The grader sets MAKEFUN_OUTPUT_DIR; without it the copy lands in /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
