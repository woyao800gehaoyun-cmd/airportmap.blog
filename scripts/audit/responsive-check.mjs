#!/usr/bin/env node
/**
 * Real-browser responsive, overflow, console error, and interactive UI audit
 * Tests all 10 required viewports using headless Chrome/Edge via CDP (zero extra deps).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
const ROUTES = [
  '/',
  '/airport-recommend/',
  '/airport-ranking/',
  '/brands/',
  '/brands/guangnianti/',
  '/brands/compare/',
  '/clients/clash-verge/',
  '/search/',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No Chrome or Edge binary found.');
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST_DIR, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        const alt = path.join(DIST_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(alt).pipe(res);
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        const arr = this.listeners.get(msg.method) || [];
        for (const fn of arr) fn(msg.params);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  close() {
    this.ws.close();
  }
}

async function waitForDebugger(port, retries = 40) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for headless browser CDP.');
}

async function main() {
  const browserPath = findBrowser();
  const { server, port } = await startStaticServer();
  const cdpPort = 9222 + Math.floor(Math.random() * 500);
  const userDataDir = path.join(process.env.TEMP || '.', `airportmap-cdp-${Date.now()}`);

  const proc = spawn(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let client;
  try {
    const wsUrl = await waitForDebugger(cdpPort);
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => {
      ws.addEventListener('open', res, { once: true });
      ws.addEventListener('error', rej, { once: true });
    });
    client = new CDPClient(ws);
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');

    const consoleErrors = [];
    const failedRequests = [];
    let currentLabel = '';

    client.on('Runtime.exceptionThrown', (p) => {
      consoleErrors.push(`${currentLabel}: ${p.exceptionDetails?.text || 'Uncaught exception'}`);
    });
    client.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        const text = (p.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(`${currentLabel}: console.error ${text}`);
      }
    });
    client.on('Network.responseReceived', (p) => {
      if (p.response.status >= 400) {
        failedRequests.push(`${currentLabel}: HTTP ${p.response.status} ${p.response.url}`);
      }
    });

    const navigate = async (url) => {
      const loaded = new Promise((res) => {
        const handler = () => res();
        client.on('Page.loadEventFired', handler);
      });
      await client.send('Page.navigate', { url });
      await loaded;
      await new Promise((r) => setTimeout(r, 150));
    };

    const evalJs = async (expression) => {
      const r = await client.send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
      return r.result?.value;
    };

    const overflows = [];
    const checkedPairs = [];

    for (const width of VIEWPORTS) {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: width <= 768,
      });

      const routesForWidth = width === 320 || width === 375 || width === 768 || width === 1440
        ? ROUTES
        : ['/', '/airport-ranking/', '/brands/'];

      for (const route of routesForWidth) {
        currentLabel = `${width}px ${route}`;
        await navigate(`http://127.0.0.1:${port}${route}`);
        const metrics = await evalJs(`(() => {
          const docEl = document.documentElement;
          const body = document.body;
          const h1 = document.querySelector('h1');
          const nav = document.querySelector('.primary-nav');
          const mobileBtn = document.querySelector('.mobile-menu-btn');
          return {
            innerWidth: window.innerWidth,
            scrollWidth: docEl.scrollWidth,
            bodyScrollWidth: body.scrollWidth,
            hasH1: Boolean(h1 && h1.textContent.trim()),
            navVisible: nav ? getComputedStyle(nav).display !== 'none' : false,
            mobileBtnVisible: mobileBtn ? getComputedStyle(mobileBtn).display !== 'none' : false,
            brokenImgs: Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).length
          };
        })()`);

        checkedPairs.push({ width, route, ...metrics });
        if (metrics.scrollWidth > metrics.innerWidth + 1) {
          overflows.push(`${width}px ${route}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`);
        }
        if (!metrics.hasH1) {
          consoleErrors.push(`${currentLabel}: Missing visible H1`);
        }
        if (metrics.brokenImgs > 0) {
          consoleErrors.push(`${currentLabel}: ${metrics.brokenImgs} broken image(s)`);
        }
      }
    }

    // Interactive checks
    const interactiveResults = {};

    // 1. Mobile drawer at 375px
    await client.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
    currentLabel = 'interactive-mobile-menu';
    await navigate(`http://127.0.0.1:${port}/`);
    interactiveResults.mobileMenu = await evalJs(`(() => {
      const btn = document.getElementById('mobile-menu-toggle');
      const drawer = document.getElementById('mobile-drawer');
      const closeBtn = document.getElementById('mobile-menu-close');
      btn.click();
      const opened = drawer.classList.contains('open');
      closeBtn.click();
      const closed = !drawer.classList.contains('open');
      return { opened, closed };
    })()`);

    // 2. Brand filter on /brands/ at 1280px
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    currentLabel = 'interactive-brand-filter';
    await navigate(`http://127.0.0.1:${port}/brands/`);
    interactiveResults.brandFilter = await evalJs(`(() => {
      const input = document.getElementById('filter-keyword');
      const reset = document.getElementById('filter-reset');
      const visibleCount = () => Array.from(document.querySelectorAll('[data-brand-card]')).filter(c => c.style.display !== 'none').length;
      const before = visibleCount();
      input.value = '光年梯';
      input.dispatchEvent(new Event('input'));
      const filtered = visibleCount();
      reset.click();
      const afterReset = visibleCount();
      return { before, filtered, afterReset };
    })()`);

    // 3. Brand compare toggle on /brands/compare/
    currentLabel = 'interactive-brand-compare';
    await navigate(`http://127.0.0.1:${port}/brands/compare/`);
    interactiveResults.brandCompare = await evalJs(`(() => {
      const firstBtn = document.querySelector('[data-compare-slug]');
      const visibleRows = () => Array.from(document.querySelectorAll('#compare-table-host tbody tr')).filter(r => r.style.display !== 'none').length;
      const before = visibleRows();
      firstBtn.click();
      const afterToggle = visibleRows();
      return { before, afterToggle };
    })()`);

    // 4. Pagefind search on /search/
    currentLabel = 'interactive-pagefind-search';
    await navigate(`http://127.0.0.1:${port}/search/?q=2026%E6%9C%BA%E5%9C%BA%E6%8E%A8%E8%8D%90`);
    await new Promise((r) => setTimeout(r, 1200));
    interactiveResults.pagefindSearch = await evalJs(`(() => {
      const input = document.querySelector('.pagefind-ui__search-input');
      const results = document.querySelectorAll('.pagefind-ui__result');
      return { hasInput: Boolean(input), resultCount: results.length };
    })()`);

    console.log('=== REAL BROWSER RESPONSIVE & INTERACTIVE AUDIT ===');
    console.log(`Viewports tested: ${VIEWPORTS.join(', ')}px (${checkedPairs.length} viewport×route checks)`);
    console.log(`Horizontal overflows: ${overflows.length}`);
    console.log(`Console / runtime errors: ${consoleErrors.length}`);
    console.log(`Failed network requests (>=400): ${failedRequests.length}`);
    console.log('Interactive checks:', JSON.stringify(interactiveResults));

    if (overflows.length) console.error('OVERFLOWS:', overflows);
    if (consoleErrors.length) console.error('CONSOLE ERRORS:', consoleErrors);
    if (failedRequests.length) console.error('FAILED REQUESTS:', failedRequests);

    const interactiveOk =
      interactiveResults.mobileMenu.opened &&
      interactiveResults.mobileMenu.closed &&
      interactiveResults.brandFilter.filtered === 1 &&
      interactiveResults.brandFilter.afterReset === interactiveResults.brandFilter.before &&
      interactiveResults.brandCompare.afterToggle === interactiveResults.brandCompare.before - 1 &&
      interactiveResults.pagefindSearch.hasInput &&
      interactiveResults.pagefindSearch.resultCount > 0;

    if (overflows.length || consoleErrors.length || failedRequests.length || !interactiveOk) {
      console.error('RESPONSIVE / INTERACTIVE AUDIT FAILED');
      process.exitCode = 1;
    } else {
      console.log('ALL 10 VIEWPORTS + INTERACTIVE CHECKS PASSED WITH ZERO ERRORS.');
    }
  } finally {
    if (client) client.close();
    proc.kill();
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
