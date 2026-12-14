// Readable source for the golfed main.ts entrypoint (243 bytes).
// Each maximal run of identical characters becomes <count><char>.
import { readdirSync, readFileSync, writeFileSync } from "fs";

for (const name of readdirSync("/input")) {
  const [count, ...lines] = readFileSync("/input/" + name, "utf8")
    .trim()
    .split(/\s+/);
  const encoded = lines
    .slice(0, Number(count))
    .map((line) =>
      line.replace(/(.)\1*/g, (run, ch) => run.length + ch),
    )
    .join("\n");
  writeFileSync("/output/" + name.replace(".in", ".out"), encoded);
}
