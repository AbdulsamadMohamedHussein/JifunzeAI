/**
 * Copies the lesson content that currently lives in the front end into a JSON
 * file the backend can seed into SQLite. Run it whenever content.js changes:
 *
 *   node scripts/export-content.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { LESSON_CONTENT } from "../frontend/src/modules/content.js";

const outDir = path.resolve("backend/src/database/content");
await mkdir(outDir, { recursive: true });

const file = path.join(outDir, "lessonContent.en.json");
await writeFile(file, `${JSON.stringify(LESSON_CONTENT, null, 2)}\n`, "utf8");

const lessonCount = Object.keys(LESSON_CONTENT).length;
console.log(`Exported ${lessonCount} lessons to ${path.relative(process.cwd(), file)}`);
