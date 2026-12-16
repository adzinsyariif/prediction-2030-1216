import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";

const prediction =
  "In 2030, the family group chat gets an AI moderator whose first act is muting Dad for forwarding the same good-morning sticker for the 400th morning.";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, prediction + "\n", "utf8");
