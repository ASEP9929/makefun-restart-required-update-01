// Writes the brutally honest restart popup line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to install updates. Your 40 unsaved tabs are about to die — including the one from March you kept open 'just in case'. It was never read. It never will be. [Restart now]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
