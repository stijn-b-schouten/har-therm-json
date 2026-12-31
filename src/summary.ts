import { readFileSync } from "node:fs";
const pairs: [string, number][] = [];
for (const line of readFileSync(0, "utf8").split(/\r?\n/)) {
  const m = line.match(/^\+"(time|temp_c)":\s*([0-9.]+)/);
  if (m) pairs.push([m[1], Number(m[2])]);
}
pairs.sort((a, b) => a[0].localeCompare(b[0]));
const out = Object.fromEntries(pairs);
process.stdout.write(`${JSON.stringify(out)}\n`);