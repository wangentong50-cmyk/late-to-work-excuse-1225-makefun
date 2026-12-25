import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my badge wouldn't scan, so security made me prove I work here by sighing at a spreadsheet until it felt familiar.";

const MAX_CHARS = 140;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing space");
  const lower = text.toLowerCase();
  if (!lower.includes("late") || !lower.includes("work")) {
    throw new Error("excuse must mention being late and work");
  }
  if (/\s{2,}/.test(text)) throw new Error("entry must use single spaces");
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
