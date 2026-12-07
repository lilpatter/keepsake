// Writes the README's list of save editors from save-editors.json, between the
// <!-- save-editors:start --> and <!-- save-editors:end --> lines. Each full release of Keepsake
// updates save-editors.json, and the Save editors workflow runs this, so the README never needs
// editing by hand for a new editor. Usage: node .github/scripts/save-editors.mjs
import { readFile, writeFile } from "node:fs/promises";

const list = JSON.parse(await readFile("save-editors.json", "utf8"));
const cell = (s) => String(s).replace(/\|/g, "\|").replace(/\r?\n/g, " ");
const rows = list.editors.map((e) => `| **${cell(e.game)}** | ${cell(e.platform)} | ${cell(e.editions)} | ${cell(e.edits)} |`);
const block = [
  "<!-- save-editors:start -->",
  "<!-- Written from save-editors.json by .github/scripts/save-editors.mjs: edit that file, not this list. -->",
  list.intro,
  "",
  `| ${list.columns.join(" | ")} |`,
  `| ${list.columns.map(() => "---").join(" | ")} |`,
  ...rows,
  "",
  list.note,
  "<!-- save-editors:end -->",
].join("\n");

const readme = await readFile("README.md", "utf8");
const start = readme.indexOf("<!-- save-editors:start -->");
const end = readme.indexOf("<!-- save-editors:end -->");
if (start < 0 || end < start) throw new Error("README.md has no <!-- save-editors:start --> … <!-- save-editors:end --> section.");
const next = readme.slice(0, start) + block + readme.slice(end + "<!-- save-editors:end -->".length);
if (next !== readme) {
  await writeFile("README.md", next);
  console.log(`README.md: ${list.editors.length} save editors.`);
} else {
  console.log("README.md is up to date.");
}
