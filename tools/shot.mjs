#!/usr/bin/env node
// Screenshot pages of the game in headless Chrome, to check a puzzle or a map by eye.
//   node tools/shot.mjs OUT_DIR URL [URL ...]      (env WAIT=ms per page, default 2500)
// Use the dev page, e.g.  http://localhost:5000/?dev&play=<puzzle id>   (opens that puzzle)
//                         http://localhost:5000/?dev&stage=5-2          (shows that map)
// Saves OUT_DIR/1.png, 2.png, ... and prints any page errors. Env WIDTH/HEIGHT set the
// viewport (default 1280 x 900; try WIDTH=390 HEIGHT=844 for a phone).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [out, ...urls] = process.argv.slice(2);
if (!out || !urls.length) { console.log('usage: node tools/shot.mjs OUT_DIR URL [URL ...]'); process.exit(1); }
const base = path.join(os.homedir(), '.cache/ms-playwright');
const dir = fs.readdirSync(base).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const sub = fs.readdirSync(path.join(base, dir)).find(d => d.startsWith('chrome-'));
const chrome = path.join(base, dir, sub, 'chrome-headless-shell');
const port = 9400 + Math.floor(Math.random() * 500);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'shot-'));
const proc = spawn(chrome, ['--no-sandbox', '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + profile, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs = null;
for (let i = 0; i < 100 && !(tabs && tabs.some(t => t.type === "page")); i++) { await sleep(300); try { tabs = await (await fetch("http://127.0.0.1:" + port + "/json")).json(); } catch { } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let n = 0; const waiting = new Map(); const errs = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (waiting.has(m.id)) { waiting.get(m.id)(m.result); waiting.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errs.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const send = (method, params) => new Promise(r => { const id = ++n; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
await send('Runtime.enable'); await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: Number(process.env.WIDTH || 1280), height: Number(process.env.HEIGHT || 900), deviceScaleFactor: 1, mobile: Number(process.env.WIDTH || 1280) < 700 });
fs.mkdirSync(out, { recursive: true });
let i = 0;
for (const url of urls) {
  await send('Page.navigate', { url });
  await sleep(Number(process.env.WAIT || 2500));
  const sh = await send('Page.captureScreenshot', { format: 'png' });
  const file = path.join(out, (++i) + '.png');
  fs.writeFileSync(file, Buffer.from(sh.data, 'base64'));
  console.log(file + '  ' + url);
}
if (errs.length) console.log('Page errors:\n  ' + errs.join('\n  '));
proc.kill();
fs.rmSync(profile, { recursive: true, force: true });
process.exit(0);
