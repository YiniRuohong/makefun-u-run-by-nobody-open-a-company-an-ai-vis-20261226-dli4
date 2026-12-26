import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { entryText } from "./sentence.ts";

const entry = entryText;

export function validateEntry(text: string): boolean {
  return text.length >= 1 && text.length <= 199 && text === text.trimEnd();
}

function main(): void {
  assert.ok(
    validateEntry(entry),
    "sentence must be 1-199 characters with no trailing whitespace",
  );
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(entry);
  console.log("length: " + entry.length);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main();
}
