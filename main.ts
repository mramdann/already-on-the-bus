import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus, to the one passenger it could hear from half a street away.
const excuse =
  "I did see you waving, Janet, " +
  "but I'd just heard you tell your boss you were already on the bus.";

// The bounty's gate allows 280 characters; its judge marks down a second sentence.
const MAX_CHARACTERS = 280;

function problemWith(text: string): string | null {
  const characters = [...text].length;
  if (characters < 1 || characters > MAX_CHARACTERS) return `${characters} characters`;
  if (text !== text.trim() || /[\r\n]/.test(text)) return "stray white space";
  if (!/^[^.!?]+[.!?]$/.test(text)) return "not exactly one sentence";
  return null;
}

const problem = problemWith(excuse);
if (problem) throw new Error(`The bus needs a better excuse: ${problem}`);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
