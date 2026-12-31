#!/usr/bin/env node
// Validates that all relative markdown links in README.md exist on disk.
import fs from 'node:fs';
import path from 'node:path';

const readme = fs.readFileSync('README.md', 'utf8');
const matches = [...readme.matchAll(/\]\(([^)]+)\)/g)];
let checked = 0;
let broken = 0;

for (const m of matches) {
  const target = m[1].split('#')[0].trim();
  if (!target || /^(https?:|mailto:)/i.test(target)) continue;
  checked++;
  if (!fs.existsSync(path.resolve(target))) {
    broken++;
    console.error(`BROKEN LINK: ${target}`);
  } else {
    console.log(`OK LINK: ${target}`);
  }
}

if (broken > 0) {
  console.error(`\n${broken} broken link(s) found.`);
  process.exit(1);
}
console.log(`\nAll ${checked} local README links verified.`);
