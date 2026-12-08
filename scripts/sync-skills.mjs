// Copies the shared folders listed in sync.json to every repo listed there. Nothing else in those
// repos is touched. Dry run unless --push is given. --push needs PLUGIN_SYNC_TOKEN (contents write).
// Usage: node scripts/sync-skills.mjs [--push]
import { mkdtempSync, rmSync, cpSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const push = process.argv.includes('--push');
const { repos, paths } = JSON.parse(readFileSync(join(root, 'sync.json'), 'utf8'));
const token = process.env.PLUGIN_SYNC_TOKEN;
const base = process.env.SYNC_BASE ?? `https://x-access-token:${token}@github.com`; // SYNC_BASE is for local tests

const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
for (const p of paths) if (!existsSync(join(root, p))) throw new Error(`${p} is missing`);
const sha = git(root, 'rev-parse', '--short', 'HEAD');

if (!token && !process.env.SYNC_BASE) {
  console.log(`PLUGIN_SYNC_TOKEN is not set, so nothing is compared or pushed.\nWould sync ${paths.join(', ')} to: ${repos.join(', ')}`);
  process.exit(0);
}

let failed = false;
for (const repo of repos) {
  const work = mkdtempSync(join(tmpdir(), 'sync-'));
  try {
    git(work, 'init', '-q', '-b', 'main');
    git(work, 'remote', 'add', 'origin', `${base}/${repo}.git`);
    let hasHistory = true;
    try { git(work, 'fetch', '-q', '--depth', '1', 'origin', 'main'); git(work, 'reset', '-q', '--hard', 'FETCH_HEAD'); } catch { hasHistory = false; }
    for (const p of paths) {
      rmSync(join(work, p), { recursive: true, force: true });
      cpSync(join(root, p), join(work, p), { recursive: true });
    }
    git(work, 'add', '-A');
    const changes = git(work, 'status', '--porcelain');
    if (!changes) { console.log(`${repo}: up to date`); continue; }
    console.log(`${repo}: ${changes.split('\n').length} changed file(s)\n${changes}`);
    if (!push) { console.log(`${repo}: dry run, not pushed`); continue; }
    git(work, '-c', 'user.name=elmah.io plugin sync', '-c', 'user.email=info@elmah.io', 'commit', '-q', '-m', `Sync skills and agents from elmah-io-ai-plugin ${sha}`);
    git(work, 'push', '-q', 'origin', 'HEAD:main');
    console.log(`${repo}: pushed${hasHistory ? '' : ' (first commit)'}`);
  } catch (e) {
    failed = true;
    console.error(`${repo}: ${String(e.stderr || e.message).replaceAll(token ?? '\0', '***')}`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
if (failed) process.exit(1);
