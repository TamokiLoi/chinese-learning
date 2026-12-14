import { mkdirSync, writeFileSync } from "node:fs";
import { hanziCharacters } from "./hanzi-character-sources.mjs";

const records = {};
const missing = [];
let nextIndex = 0;
const workerCount = 12;
async function worker() {
  while (nextIndex < hanziCharacters.length) {
    const character = hanziCharacters[nextIndex++];
    const url = `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(character)}.json`;
    let lastError;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const source = await response.json();
        if (!Array.isArray(source.strokes) || !Array.isArray(source.medians) || source.strokes.length === 0) {
          throw new Error("incomplete record");
        }
        records[character] = {
          strokes: source.strokes,
          medians: source.medians,
          radStrokes: Array.isArray(source.radStrokes) ? source.radStrokes : []
        };
        lastError = undefined;
        break;
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }
    if (lastError) missing.push({ character, reason: lastError.message });
  }
}

await Promise.all(Array.from({ length: workerCount }, worker));
const outputDirectory = new URL("../public/hanzi-strokes/blocks/", import.meta.url);
mkdirSync(outputDirectory, { recursive: true });
const groupedRecords = new Map();
for (const [character, record] of Object.entries(records)) {
  const block = ((character.codePointAt(0) ?? 0) >> 8).toString(16).padStart(3, "0");
  const blockRecords = groupedRecords.get(block) ?? {};
  blockRecords[character] = record;
  groupedRecords.set(block, blockRecords);
}
for (const [block, characters] of groupedRecords) {
  writeFileSync(new URL(`${block}.json`, outputDirectory), `${JSON.stringify({
    source: "hanzi-writer-data@2.0.1 / Make Me a Hanzi / Arphic fonts",
    license: "Arphic Public License",
    characters
  })}\n`, "utf8");
}
writeFileSync(new URL("../src/hanziCharacterCatalog.ts", import.meta.url),
  `export const supportedHanziCharacters = ${JSON.stringify(hanziCharacters.join(""))};\n`);
console.log(`Wrote ${Object.keys(records).length}/${hanziCharacters.length} characters across ${groupedRecords.size} local stroke-data shards.`);
if (missing.length) console.warn(`Stroke records unavailable for ${missing.length} characters: ${missing.slice(0, 50).map(({ character }) => character).join("")}${missing.length > 50 ? "…" : ""}`);
