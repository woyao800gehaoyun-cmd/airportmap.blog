#!/usr/bin/env node
/**
 * Bing / IndexNow submission script for airportmap.blog
 * Usage:
 *   INDEXNOW_KEY=your_key node scripts/seo/submit-indexnow.mjs
 *   node scripts/seo/submit-indexnow.mjs --dry-run
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'airportmap.blog';
const SITE_ROOT = `https://${HOST}`;
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const isDryRun = process.argv.includes('--dry-run');
const key = process.env.INDEXNOW_KEY || '';

function extractUrlsFromXml(xmlText) {
  const matches = [...xmlText.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

function collectSitemapUrls() {
  const sitemap0 = path.join(DIST_DIR, 'sitemap-0.xml');
  const sitemapIndex = path.join(DIST_DIR, 'sitemap-index.xml');
  if (fs.existsSync(sitemap0)) {
    return extractUrlsFromXml(fs.readFileSync(sitemap0, 'utf8'));
  }
  if (fs.existsSync(sitemapIndex)) {
    const indexUrls = extractUrlsFromXml(fs.readFileSync(sitemapIndex, 'utf8'));
    const collected = [];
    for (const u of indexUrls) {
      const fileName = path.basename(new URL(u).pathname);
      const localPath = path.join(DIST_DIR, fileName);
      if (fs.existsSync(localPath)) {
        collected.push(...extractUrlsFromXml(fs.readFileSync(localPath, 'utf8')));
      }
    }
    return collected;
  }
  return [];
}

async function main() {
  const urlList = collectSitemapUrls();
  if (urlList.length === 0) {
    console.error('[IndexNow] No URLs found in dist/sitemap-*.xml. Run npm run build first.');
    process.exit(1);
  }

  console.log(`[IndexNow] Found ${urlList.length} URLs for ${HOST}.`);

  if (isDryRun) {
    console.log('[IndexNow] Dry run enabled. Sample payload:');
    console.log(
      JSON.stringify(
        {
          host: HOST,
          key: key ? '***REDACTED***' : '<SET_INDEXNOW_KEY_ENV>',
          keyLocation: `${SITE_ROOT}/${key || '<INDEXNOW_KEY>'}.txt`,
          urlListCount: urlList.length,
          sampleUrls: urlList.slice(0, 5),
        },
        null,
        2
      )
    );
    return;
  }

  if (!key) {
    console.error(
      '[IndexNow] Missing INDEXNOW_KEY environment variable. Place <key>.txt in public/ and set INDEXNOW_KEY before submitting.'
    );
    process.exit(1);
  }

  const keyFile = path.join(DIST_DIR, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`[IndexNow] Verification file not found at dist/${key}.txt. Add public/${key}.txt first.`);
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `${SITE_ROOT}/${key}.txt`,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
  console.log('[IndexNow] Submission accepted.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
