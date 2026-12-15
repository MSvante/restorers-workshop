// node drive.mjs OUT URL step...   step = "wait:ms" | "shot:name" | "js:code"
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [out, url, ...steps] = process.argv.slice(2);
const base = path.join(os.homedir(), '.cache/ms-playwright');
const dir = fs.readdirSync(base).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const sub = fs.readdirSync(path.join(base, dir)).find(d => d.startsWith('chrome-'));
const chrome = path.join(base, dir, sub, 'chrome-headless-shell');
const port = 9400 + Math.floor(Math.random() * 500);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'drv-'));
const proc = spawn(chrome, ['--no-sandbox', '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs = null;
for (let i = 0; i < 100 && !(tabs && tabs.some(t => t.type === 'page')); i++) { await sleep(300); try { tabs = await (await fetch('http://127.0.0.1:' + port + '/json')).json(); } catch { } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let n = 0; const waiting = new Map(); const errs = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data);
  if (waiting.has(m.id)) { waiting.get(m.id)(m.result); waiting.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errs.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
  if (m.method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: true });
});
const send = (method, params) => new Promise(r => { const id = ++n; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
const W = Number(process.env.WIDTH || 1280), H = Number(process.env.HEIGHT || 900);
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 700 });
if (process.env.REDUCED) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
fs.mkdirSync(out, { recursive: true });
await send('Page.navigate', { url });
for (const s of steps) {
  const [k, ...rest] = s.split(':'); const v = rest.join(':');
  if (k === 'wait') await sleep(Number(v));
  else if (k === 'shot') { const sh = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(out, v + '.png'), Buffer.from(sh.data, 'base64')); console.log('shot', v); }
  else if (k === 'js') { const r = await send('Runtime.evaluate', { expression: v, awaitPromise: true, returnByValue: true }); console.log('js', JSON.stringify(r.result?.value ?? r.exceptionDetails?.text)); }
}
if (errs.length) console.log('Page errors:\n  ' + errs.join('\n  ')); else console.log('no page errors');
proc.kill(); fs.rmSync(profile, { recursive: true, force: true }); process.exit(0);
