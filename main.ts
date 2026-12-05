// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun bounty: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
// Writes the forecast entry to /output/entry.txt (OUTPUT_DIR override for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH rebounds to $1,380–$1,430 tomorrow, from ~$1,290 now. Today's 17% flush to $1,243 was a liquidation cascade — a record $3.76B of leveraged positions wiped out on Dec 4 — not fresh spot selling. The forced perp selling is exhausted, funding is deeply negative with shorts crowded in, and buyers defended $1,243, the lowest since January 2023. First stop overhead is $1,414, today's open and the level that broke. Wrong if ETH closes the day below $1,243: that would mean spot sellers, not the cascade, are driving the tape.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
