import { mkdirSync, writeFileSync } from "node:fs";

// Final: a tired wallet reviews its owner, Yelp style.
// The wallet was there for the 2am choices; it holds the receipts, literally.
const entry =
  "★☆☆☆☆ Would not be carried again: he gasps at prices in public that he chose at 2am. I was there. I have receipts.";

if (entry.length > 199) throw new Error(`entry too long: ${entry.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
