#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src/content/articles');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function estimateChars(raw) {
  const body = raw.replace(/^---[\s\S]*?---/, '');
  return body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*`|_\-\[\]()]/g, '')
    .replace(/\s+/g, '').length;
}

const files = walk(ROOT).sort();
let done = 0;
const todo = [];
for (const f of files) {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  const c = estimateChars(fs.readFileSync(f, 'utf8'));
  const target = rel.startsWith('reviews/') ? 4500 : 8800;
  if (c >= target) done++;
  else todo.push({ rel, c });
}
console.log(`Total: ${files.length} | Done: ${done} | Remaining: ${todo.length}`);
for (const t of todo) {
  console.log(`  TODO: ${t.rel} (${t.c} chars)`);
}
