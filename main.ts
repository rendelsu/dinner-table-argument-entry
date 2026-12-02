import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Soup is just a beverage with obstacles; calling it dinner lets restaurants sell hot water at main-course prices.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, "utf8");
