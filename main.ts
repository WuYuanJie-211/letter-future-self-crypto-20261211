import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const letter =
  "Dear future me, remember the night a Telegram moderator named Support_Kyle9 promised a $190 airdrop and you handed over your 12-word Ledger seed. In 11 seconds, 1.47 ETH was gone. Real protocols never DM first; every shortcut is a trapdoor with a nicer font.";

if (letter.length < 1 || letter.length > 500) {
  throw new Error(`Entry length ${letter.length} is outside the 1-500 character gate`);
}

const outputPath = process.env.ENTRY_OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, letter, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
