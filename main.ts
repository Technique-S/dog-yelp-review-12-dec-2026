// main.ts - entry for "Your Dog's One-Line Yelp Review of Living With You".
// Writes one line to /output/entry.txt, then reads it back and checks it.
// This file is the whole entry: the review lives in advice.ts and this runner
// validates it, writes it and confirms what the filesystem actually holds.
// It runs under Node 22 with type stripping, so it uses node:fs only.
import { readFileSync, writeFileSync } from "node:fs";
import { buildLine, LIMIT } from "./advice.ts";

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function assertLine(line: string): void {
  if (typeof line !== "string") {
    throw new Error("the review is not a string");
  }
  if (line.length < 1 || line.length > LIMIT) {
    throw new Error(`line is ${line.length} characters, limit ${LIMIT}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line contains a line break");
  }
  if (!line.startsWith("★")) {
    throw new Error("line does not open with a Yelp rating");
  }
  if (line.split("★").length - 1 < 1) {
    throw new Error("line carries no rating");
  }
}

const text = buildLine();
assertLine(text);

const target = `${outDir()}/entry.txt`;
writeFileSync(target, text);

const readBack = readFileSync(target, "utf8");
if (readBack !== text) {
  throw new Error(`read-back differs: ${JSON.stringify(readBack)}`);
}
if (readBack.length !== text.length) {
  throw new Error(`read-back length differs: ${readBack.length} vs ${text.length}`);
}
console.log(readBack);