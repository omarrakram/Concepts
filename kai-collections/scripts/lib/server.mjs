// Starts `vite preview` on a free port (building first if dist/ is missing) and resolves its base URL.
import { spawn, execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { connect } from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));

/** true when something already accepts connections on the port (an orphaned preview from an earlier run, say) */
const listening = (port) =>
  new Promise((res) => {
    const s = connect({ host: '127.0.0.1', port });
    const done = (v) => (s.destroy(), res(v));
    s.setTimeout(2000, () => done(false));
    s.once('connect', () => done(true));
    s.once('error', () => done(false));
  });

export async function startServer({ port = 4317, build = false } = {}) {
  if (build || !existsSync(resolve(ROOT, 'dist/index.html'))) {
    console.log('[server] building…');
    execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
  }
  // the readiness poll below would happily talk to someone else's server
  if (await listening(port)) throw new Error(`port ${port} already serves something (an orphaned vite preview from an earlier run?) — stop it first`);
  // own process group, so stop() takes down npx *and* the vite server it spawned
  const proc = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: ROOT,
    stdio: 'ignore',
    detached: true,
  });
  let exited = null;
  proc.once('exit', (code, signal) => (exited = { code, signal }));
  proc.once('error', (e) => (exited = { code: e.code ?? e.message, signal: null }));
  // detached, so Ctrl-C or a crash would orphan it: take the group down with this process
  const onSignal = (sig) => {
    stop();
    process.exit(sig === 'SIGINT' ? 130 : 143);
  };
  const kill = () => {
    try {
      process.kill(-proc.pid, 'SIGTERM');
    } catch {}
  };
  function stop() {
    kill();
    process.off('exit', kill);
    process.off('SIGINT', onSignal);
    process.off('SIGTERM', onSignal);
  }
  process.on('exit', kill);
  process.once('SIGINT', onSignal);
  process.once('SIGTERM', onSignal);
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    if (exited) {
      stop();
      throw new Error(`vite preview exited early (${exited.signal ?? `exit code ${exited.code}`})`);
    }
    try {
      const r = await fetch(base + '/', { signal: AbortSignal.timeout(2000) });
      if (r.ok) return { base, stop };
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  stop();
  throw new Error('preview server did not start');
}

export const arg = (k, d) => {
  const hit = process.argv.find((a) => a.startsWith(`--${k}=`));
  return hit ? hit.slice(k.length + 3) : process.argv.includes(`--${k}`) ? true : d;
};
