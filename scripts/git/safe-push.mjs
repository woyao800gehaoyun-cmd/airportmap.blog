#!/usr/bin/env node
/**
 * Safe non-hanging Git push helper for airportmap.blog
 * - Disables interactive terminal prompts (GIT_TERMINAL_PROMPT=0)
 * - Enforces a hard timeout so push can never hang indefinitely
 */
import { spawn } from 'node:child_process';

const TIMEOUT_MS = Number(process.env.GIT_PUSH_TIMEOUT_MS || 60000);
const args = ['push', 'origin', 'HEAD', '--progress'];

const child = spawn('git', args, {
  stdio: 'inherit',
  env: {
    ...process.env,
    GIT_TERMINAL_PROMPT: '0',
    GCM_INTERACTIVE: 'never',
    GIT_EDITOR: 'true',
  },
});

const timer = setTimeout(() => {
  console.error(`\n[safe-push] Push timed out after ${TIMEOUT_MS / 1000}s; terminating to avoid hang.`);
  child.kill('SIGTERM');
  setTimeout(() => child.kill('SIGKILL'), 3000);
  process.exit(124);
}, TIMEOUT_MS);

child.on('exit', (code) => {
  clearTimeout(timer);
  process.exit(code ?? 1);
});

child.on('error', (err) => {
  clearTimeout(timer);
  console.error('[safe-push] Failed to spawn git:', err.message);
  process.exit(1);
});
