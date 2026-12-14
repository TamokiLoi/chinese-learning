import { mkdirSync, writeFileSync } from "node:fs";
import { hanziCharacters } from "./hanzi-character-sources.mjs";

const sourceCommit = "bddc96d41bef78427ed0e034e9f7e31d71fd1b92";
const wantedCharacters = new Set(hanziCharacters);

const response = await fetch(`https://raw.githubusercontent.com/skishore/makemeahanzi/${sourceCommit}/dictionary.txt`);
if (!response.ok) throw new Error(`Could not download Make Me a Hanzi dictionary (${response.status})`);
const rows = (await response.text()).split(/\r?\n/);
const characters = {};
for (const row of rows) {
  if (!row) continue;
  const item = JSON.parse(row);
  if (!wantedCharacters.has(item.character)) continue;
  characters[item.character] = { radical: item.radical, decomposition: item.decomposition };
}

const missing = [...wantedCharacters].filter((character) => !characters[character]);
if (missing.length) console.warn(`Component records unavailable for ${missing.length} characters: ${missing.join("")}`);
const outputDirectory = new URL("../public/hanzi-components/blocks/", import.meta.url);
mkdirSync(outputDirectory, { recursive: true });
const groupedRecords = new Map();
for (const [character, record] of Object.entries(characters)) {
  const block = ((character.codePointAt(0) ?? 0) >> 8).toString(16).padStart(3, "0");
  const blockRecords = groupedRecords.get(block) ?? {};
  blockRecords[character] = record;
  groupedRecords.set(block, blockRecords);
}
for (const [block, blockCharacters] of groupedRecords) {
  writeFileSync(new URL(`${block}.json`, outputDirectory), `${JSON.stringify({
    source: `Make Me a Hanzi dictionary.txt @ ${sourceCommit}`,
    license: "GNU LGPL v3 or later",
    characters: blockCharacters
  })}\n`, "utf8");
}
writeFileSync(new URL("../NOTICE.md", outputDirectory), `# Hanzi character structure data attribution\n\nFiles in hanzi-components/blocks contain modified subsets of the radical and decomposition fields from Make Me a Hanzi dictionary.txt, pinned to commit ${sourceCommit}. The subset covers ${Object.keys(characters).length} distinct Han characters found across all course lessons, vocabulary, workbook vocabulary, HSK 3.0 Level 1, and pronunciation lessons in this app. Definitions, pronunciations, and etymology text are not included.\n\n- Source: https://github.com/skishore/makemeahanzi\n- Upstream source data: Unihan and CJKlib\n- License: GNU LGPL version 3 or later. See LGPL-3.0.txt.\n- Note: ideographic decomposition sequences are a reference and may omit or simplify character components.\n`, "utf8");
console.log(`Wrote ${Object.keys(characters).length} character detail records across ${groupedRecords.size} local structure-data shards from Make Me a Hanzi @ ${sourceCommit}`);
