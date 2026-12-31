import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus has not forgotten Tuesday, and neither has its driver.
const line =
  "My driver asked you out on Tuesday and you said you'd rather walk, " +
  "so when I saw you waving, I let you.";

// House rules for the line: it fits the bounty's gate, and it stops exactly once.
const seats = 280;
const riders = Array.from(line).length;
const stops = line.match(/[.!?]/g) ?? [];
if (riders > seats) throw new Error(`Overcrowded: ${riders} characters for ${seats} seats`);
if (stops.length !== 1 || !line.endsWith(stops[0])) throw new Error("The bus must stop once, at the end");

const depot = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(depot, { recursive: true });
writeFileSync(join(depot, "entry.txt"), line);
console.log(`${line} (${riders}/${seats})`);
