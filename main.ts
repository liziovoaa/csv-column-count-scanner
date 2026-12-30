// CSV column count, by the brief's scanner taken to the letter:
// a double-quote toggles the in-quotes flag wherever it stands, except a
// doubled double-quote while inside quotes is one literal quote and the
// flag stays on; a comma while the flag is off ends a field.
// Only U+002C, U+0022 and LF mean anything, and all three are ASCII, so
// scanning the raw UTF-8 bytes is exact for every other script and emoji.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.CSV_INPUT_DIR ?? "/input";
const outputDir = process.env.CSV_OUTPUT_DIR ?? "/output";

const COMMA = 0x2c;
const QUOTE = 0x22;
const LF = 0x0a;

/**
 * @param {Buffer} data raw UTF-8 bytes of the whole input file
 * @returns {number[]} field count of each line, in file order
 */
function countFields(data) {
  const counts = [];
  let commas = 0;
  let inQuotes = false;
  let pending = false; // bytes seen since the last LF
  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      counts.push(commas + 1);
      commas = 0;
      inQuotes = false;
      pending = false;
    } else if (byte === QUOTE) {
      pending = true;
      if (inQuotes && data[i + 1] === QUOTE) {
        i++; // doubled quote inside quotes: literal, flag stays on
      } else {
        inQuotes = !inQuotes;
      }
    } else {
      pending = true;
      if (byte === COMMA && !inQuotes) commas++;
    }
  }
  // The brief ends every line with an LF; this only guards a final line
  // that somehow arrives without one, so it is never silently dropped.
  if (pending) counts.push(commas + 1);
  return counts;
}

// Sorted, so the choice is deterministic even if the input directory
// ever holds more than the one .in file the brief promises.
const inputName = readdirSync(inputDir)
  .sort()
  .find((name) => name.endsWith(".in"));
if (!inputName) throw new Error(`no .in file in ${inputDir}`);
const counts = countFields(readFileSync(join(inputDir, inputName)));
mkdirSync(outputDir, { recursive: true });
// One decimal count per line, each ending in LF; a file with no lines
// at all (which the brief excludes) would write an empty answer.
const answer = counts.length ? counts.join("\n") + "\n" : "";
writeFileSync(join(outputDir, inputName.replace(/\.in$/, ".out")), answer);
console.log(`counted ${counts.length} line(s) from ${inputName}`);
