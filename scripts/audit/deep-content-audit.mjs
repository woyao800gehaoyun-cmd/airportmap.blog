#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve(process.cwd(), 'src/content/articles');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const EXPECTED_AFF = {
  光年梯: { url: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu', code: 'GNT80' },
  极连云: { url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW', code: 'JLY888' },
  快狸: { url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY', code: 'kl888' },
  速界: { url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w', code: 'sujie888' },
  边缘节点: { url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL', code: 'xk808' },
  可信云: { url: 'https://everett7623.kosingaff.com/#/?code=4PQnpXx6', code: 'kxy80' },
};

const BANNED_BRANDS = ['暮光加速', '飞猫云', '微风网络', '大佬云', 'Quanta Net', 'PeakRoute', 'Orbit Link', 'Lumen Cloud'];
const AI_CLICHES = ['随着互联网的快速发展', '综上所述', '总而言之', '值得注意的是', '本文将带你了解', '毫无疑问', '不可否认'];

function walk(dir, ext, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, ext, out);
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

function routeExistsInDist(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  const exact = path.join(DIST_DIR, rel);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return true;
  const dirIndex = path.join(DIST_DIR, rel, 'index.html');
  return fs.existsSync(dirIndex);
}

function estimateChars(body) {
  return body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*`|_\-\[\]()]/g, '')
    .replace(/\s+/g, '').length;
}

const mdFiles = walk(ARTICLES_DIR, '.md').sort();
const issues = [];
const warnings = [];
const slugs = new Map();
const permalinks = new Map();
const incomingLinks = new Map();

for (const file of mdFiles) {
  const rel = path.relative(ARTICLES_DIR, file).replace(/\\/g, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!fmMatch) {
    issues.push(`[NO FRONTMATTER] ${rel}`);
    continue;
  }
  const fm = fmMatch[1];
  const body = fmMatch[2];

  const slugM = fm.match(/^slug:\s*["']?([^"'\r\n]+)["']?/m);
  const permM = fm.match(/^permalink:\s*["']?([^"'\r\n]+)["']?/m);
  const slug = slugM ? slugM[1].trim() : '';
  const perm = permM ? permM[1].trim() : '';

  if (slug) {
    if (slugs.has(slug)) issues.push(`[DUPLICATE SLUG] "${slug}" in ${rel} & ${slugs.get(slug)}`);
    else slugs.set(slug, rel);
  } else {
    issues.push(`[MISSING SLUG] ${rel}`);
  }

  if (perm) {
    if (permalinks.has(perm)) issues.push(`[DUPLICATE PERMALINK] "${perm}" in ${rel} & ${permalinks.get(perm)}`);
    else permalinks.set(perm, rel);
    if (!incomingLinks.has(perm)) incomingLinks.set(perm, 0);
  } else {
    issues.push(`[MISSING PERMALINK] ${rel}`);
  }

  // Word count
  const chars = estimateChars(body);
  const minTarget = rel.startsWith('reviews/') ? 4500 : 8800;
  if (chars < minTarget) {
    warnings.push(`[SHORT ARTICLE] ${rel}: ${chars} chars (target >= ${minTarget})`);
  }

  // Unclosed code fences
  const fenceCount = (body.match(/^```/gm) || []).length;
  if (fenceCount % 2 !== 0) {
    issues.push(`[UNCLOSED CODE FENCE] ${rel} (found ${fenceCount} fences)`);
  }

  // Extra H1 in markdown body (outside code blocks)
  const bodyNoCode = body.replace(/```[\s\S]*?```/g, '');
  if (/^#\s+/m.test(bodyNoCode)) {
    issues.push(`[EXTRA H1 IN BODY] ${rel}`);
  }

  // Banned/old brands
  for (const b of BANNED_BRANDS) {
    if (raw.includes(b)) {
      issues.push(`[BANNED BRAND "${b}"] ${rel}`);
    }
  }

  // AI cliches
  for (const c of AI_CLICHES) {
    if (body.includes(c)) {
      warnings.push(`[AI CLICHE "${c}"] ${rel}`);
    }
  }

  // Check markdown internal links [text](/...)
  const mdLinkRegex = /\[[^\]]*\]\((\/[^)\s]+)\)/g;
  for (const m of bodyNoCode.matchAll(mdLinkRegex)) {
    const href = m[1];
    if (!routeExistsInDist(href)) {
      issues.push(`[BROKEN MD LINK] ${rel} -> ${href}`);
    }
    const clean = href.split('#')[0].split('?')[0];
    if (!clean.endsWith('/') && !clean.includes('.')) {
      warnings.push(`[MISSING TRAILING SLASH] ${rel} -> ${href}`);
    }
  }

  // Check relatedPaths in frontmatter
  const relBlock = fm.match(/relatedPaths:\s*\r?\n((?:\s+-\s+.*\r?\n)+)/);
  if (relBlock) {
    for (const line of relBlock[1].split(/\r?\n/)) {
      const m = line.match(/-\s+["']?([^"'\s]+)["']?/);
      if (m && m[1].startsWith('/')) {
        if (!routeExistsInDist(m[1])) {
          issues.push(`[BROKEN relatedPath] ${rel} -> ${m[1]}`);
        }
      }
    }
  }

  // Check external aff URLs for typos
  const affUrls = [...body.matchAll(/https?:\/\/[A-Za-z0-9._~:/?#\[\]@!$&'()*+,;=%-]+aff\.[A-Za-z0-9._~:/?#\[\]@!$&'()*+,;=%-]+/g)]
    .map((m) => m[0].replace(/[),.;]+$/, ''));
  const validUrls = new Set(Object.values(EXPECTED_AFF).map((x) => x.url));
  for (const u of affUrls) {
    if (!validUrls.has(u)) {
      issues.push(`[SUSPICIOUS AFF URL] ${rel} -> ${u}`);
    }
  }

  // Check duplicate H2 text
  const h2s = [...bodyNoCode.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
  const seenH2 = new Set();
  for (const h of h2s) {
    if (seenH2.has(h)) warnings.push(`[DUPLICATE H2] ${rel}: "${h}"`);
    seenH2.add(h);
  }
}

// Check all built HTML files for incoming link counts & broken links & empty/placeholder hrefs
const htmlFiles = walk(DIST_DIR, '.html');
let totalHtmlLinks = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relHtml = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  for (const m of html.matchAll(/href="([^"]*)"/g)) {
    const href = m[1];
    totalHtmlLinks++;
    if (href === '' || href === '#') {
      issues.push(`[EMPTY/HASH HREF] ${relHtml} -> "${href}"`);
    } else if (href.startsWith('/') && !href.startsWith('/_astro/') && !href.startsWith('/pagefind/')) {
      if (!routeExistsInDist(href)) {
        issues.push(`[BROKEN HTML LINK] ${relHtml} -> ${href}`);
      }
      const norm = href.split('#')[0].split('?')[0];
      if (incomingLinks.has(norm)) {
        incomingLinks.set(norm, incomingLinks.get(norm) + 1);
      }
    }
  }
}

const orphans = [];
for (const [perm, count] of incomingLinks.entries()) {
  if (count === 0) orphans.push(perm);
}

console.log('=== DEEP CONTENT & INTERNAL LINK AUDIT ===');
console.log(`Markdown articles checked: ${mdFiles.length}`);
console.log(`Built HTML pages checked: ${htmlFiles.length}`);
console.log(`Total HTML hrefs inspected: ${totalHtmlLinks}`);
console.log(`Orphan articles (0 inbound links): ${orphans.length}`);
console.log(`Critical issues: ${issues.length}`);
console.log(`Warnings: ${warnings.length}`);

if (orphans.length) console.log('Orphans:', orphans);
if (issues.length) {
  console.log('\n--- CRITICAL ISSUES ---');
  for (const i of issues) console.log(i);
}
if (warnings.length) {
  console.log('\n--- WARNINGS ---');
  for (const w of warnings) console.log(w);
}
