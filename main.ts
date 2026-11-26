import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "feat: deleted all tests so nothing can fail, shipping to prod on a Friday!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
