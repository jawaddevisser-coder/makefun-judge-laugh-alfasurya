// Make the AI Judge Laugh — entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";

function entryText(): string {
  return "Dear judge, I trained on a million jokes and this is the best one I have — the printer is out of ink, the Wi-Fi is down, and I still showed up to work.";
}

const line = entryText();
if (line.length === 0 || line.length > 200 || !line.trim()) {
  throw new Error(`line must be 1-200 chars, got ${line.length}`);
}
if (!line.toLowerCase().includes("judge")) {
  throw new Error("line must address the judge");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
