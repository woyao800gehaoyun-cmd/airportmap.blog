#!/usr/bin/env node
/**
 * Full-site SEO, internal link, canonical, JSON-LD, and indexability audit for dist/
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_ORIGIN = 'https://airportmap.blog';

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function fileToRoute(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function targetExistsInDist(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  const exact = path.join(DIST_DIR, rel);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return true;
  const dirIndex = path.join(DIST_DIR, rel, 'index.html');
  if (fs.existsSync(dirIndex)) return true;
  return false;
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ directory does not exist. Run npm run build first.');
    process.exit(1);
  }

  const requiredFiles = [
    'index.html',
    '404.html',
    'robots.txt',
    'sitemap-index.xml',
    'sitemap-0.xml',
    'rss.xml',
    'pagefind/pagefind-ui.js',
    'pagefind/pagefind-ui.css',
  ];

  const missingRequired = requiredFiles.filter(
    (f) => !fs.existsSync(path.join(DIST_DIR, f))
  );

  const htmlFiles = walkHtml(DIST_DIR);
  const titleMap = new Map();
  const brokenLinks = [];
  const seoIssues = [];
  const jsonLdErrors = [];
  let totalJsonLdBlocks = 0;

  for (const file of htmlFiles) {
    const route = fileToRoute(file);
    const html = fs.readFileSync(file, 'utf8');

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      seoIssues.push(`[MISSING TITLE] ${route}`);
    } else {
      if (titleMap.has(title)) {
        seoIssues.push(`[DUPLICATE TITLE] "${title}" on ${route} and ${titleMap.get(title)}`);
      } else {
        titleMap.set(title, route);
      }
    }

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      seoIssues.push(`[MISSING DESCRIPTION] ${route}`);
    }

    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length !== 1) {
      seoIssues.push(`[H1 COUNT=${h1Matches.length}] ${route}`);
    }

    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonicalMatch || !canonicalMatch[1].startsWith(SITE_ORIGIN)) {
      seoIssues.push(`[INVALID CANONICAL] ${route} -> ${canonicalMatch?.[1] || 'none'}`);
    }

    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    const robots = robotsMatch ? robotsMatch[1].toLowerCase() : '';
    const isNoindexAllowed = route === '/search/' || route === '/404.html';
    if (!isNoindexAllowed && robots.includes('noindex')) {
      seoIssues.push(`[UNEXPECTED NOINDEX] ${route}`);
    }

    const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      totalJsonLdBlocks += 1;
      try {
        JSON.parse(m[1]);
      } catch (e) {
        jsonLdErrors.push(`[INVALID JSON-LD] ${route}: ${e.message}`);
      }
    }

    const hrefMatches = [...html.matchAll(/href="(\/[^"]*)"/g)];
    for (const m of hrefMatches) {
      const href = m[1];
      if (href.startsWith('/_astro/') || href.startsWith('/pagefind/')) continue;
      if (!targetExistsInDist(href)) {
        brokenLinks.push(`${route} -> ${href}`);
      }
    }
  }

  const robotsTxt = fs.existsSync(path.join(DIST_DIR, 'robots.txt'))
    ? fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8')
    : '';
  const badRobots = /Disallow:\s*\/\s*$/m.test(robotsTxt);

  const sitemap0 = fs.existsSync(path.join(DIST_DIR, 'sitemap-0.xml'))
    ? fs.readFileSync(path.join(DIST_DIR, 'sitemap-0.xml'), 'utf8')
    : '';
  const sitemapCount = (sitemap0.match(/<loc>/g) || []).length;

  console.log('=== airportmap.blog Site Audit Summary ===');
  console.log(`HTML pages built: ${htmlFiles.length}`);
  console.log(`Sitemap URLs indexed: ${sitemapCount}`);
  console.log(`JSON-LD blocks validated: ${totalJsonLdBlocks}`);
  console.log(`Missing required artifacts: ${missingRequired.length}`);
  console.log(`Broken internal links: ${brokenLinks.length}`);
  console.log(`SEO issues: ${seoIssues.length}`);
  console.log(`JSON-LD parse errors: ${jsonLdErrors.length}`);
  console.log(`robots.txt blocks root: ${badRobots}`);

  if (missingRequired.length) console.error('Missing files:', missingRequired);
  if (brokenLinks.length) console.error('Broken links:', [...new Set(brokenLinks)]);
  if (seoIssues.length) console.error('SEO issues:', seoIssues);
  if (jsonLdErrors.length) console.error('JSON-LD errors:', jsonLdErrors);

  if (
    missingRequired.length ||
    brokenLinks.length ||
    seoIssues.length ||
    jsonLdErrors.length ||
    badRobots
  ) {
    process.exit(1);
  }
  console.log('AUDIT PASSED WITH ZERO ERRORS.');
}

main();
