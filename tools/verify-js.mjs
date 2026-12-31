#!/usr/bin/env node
// Syntax-checks core flyagt JS and MJS files without starting a browser.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const files = [
  'js/city.js',
  'js/ui.js',
  'js/main.js',
  'js/govern.js',
  'js/lmshade.js',
  'js/bird/skin.js',
  'js/mod/weather.js',
  'js/mod/lens.js',
  'js/shade/water.js',
  'js/shade/road.js',
  'js/shade/tree.js',
  'js/extras/agartala/glb.js',
  'js/extras/agartala/page.js',
  'js/extras/agartala/ground.js',
  'tools/serve.mjs',
];

let failed = 0;
for (const f of files) {
  if (!fs.existsSync(path.resolve(f))) {
    console.warn(`SKIP (missing): ${f}`);
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
    console.log(`OK: ${f}`);
  } catch (e) {
    failed++;
    console.error(`ERR: ${f}\n${e.stderr?.toString() || e.message}`);
  }
}

if (failed > 0) {
  console.error(`\n${failed} file(s) failed syntax check.`);
  process.exit(1);
}
console.log(`\nAll ${files.length} flyagt modules passed syntax check.`);
