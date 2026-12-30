import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus, to the one passenger it could hear from half a street away.
const line =
  "I did see you waving, Janet, " +
  "but I'd just heard you tell your boss you were already on the bus.";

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
