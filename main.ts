import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, under 200 characters.
const joke =
  "I told my manager I was blocked, and she unblocked me by adding me to three more projects, so now I'm blocked in parallel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
