#!/usr/bin/env node
/**
 * Extract inline database script from vault.js into a local editable file.
 * Usage:
 *   node tools/extract-vault.mjs --pass "YOUR_PASS" --out database.src.js
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import vm from 'node:vm';

function arg(name, fallback = null) {
  const i = process.argv.indexOf(name);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  if (!v || v.startsWith('--')) return fallback;
  return v;
}

const vaultFile = arg('--vault', 'vault.js');
const outFile = arg('--out', 'database.src.js');
const pass = arg('--pass', process.env.DC_VAULT_PASS || '184645954');
const iterations = Number(arg('--iterations', '600000'));

if (!pass) {
  console.error('Missing password. Use --pass "..." or DC_VAULT_PASS env var.');
  process.exit(1);
}
if (!fs.existsSync(vaultFile)) {
  console.error(`Vault file not found: ${vaultFile}`);
  process.exit(1);
}

const vaultCode = fs.readFileSync(vaultFile, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(vaultCode, sandbox);
const b64 = sandbox.window.__DC_VAULT__;
if (typeof b64 !== 'string' || !b64) {
  console.error('window.__DC_VAULT__ not found in vault.js');
  process.exit(1);
}

const buf = Buffer.from(b64, 'base64');
const salt = buf.subarray(0, 16);
const iv = buf.subarray(16, 28);
const tag = buf.subarray(28, 44);
const ct = buf.subarray(44);

const label = Buffer.from('DELTA_CORP_LUNA_SALT_2027::V2', 'utf8');
const labelHash = crypto.createHash('sha256').update(label).digest().subarray(0, 16);
const mixedSalt = Buffer.alloc(16);
for (let i = 0; i < 16; i++) mixedSalt[i] = salt[i] ^ labelHash[i];

const key = crypto.pbkdf2Sync(pass, mixedSalt, iterations, 32, 'sha256');
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(tag);
const plain = Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8');
const payload = JSON.parse(plain);

let code = null;
if (Array.isArray(payload.scripts)) {
  const inline = payload.scripts.find((s) => s && s.type === 'inline' && typeof s.code === 'string');
  if (inline) code = inline.code;
}
if (!code && Array.isArray(payload.s)) {
  const inline = payload.s.find((s) => s && s.t === 'i' && typeof s.c === 'string');
  if (inline) code = inline.c;
}
if (!code) {
  console.error('No inline script found in payload.');
  process.exit(1);
}

fs.writeFileSync(outFile, code, 'utf8');
console.log(`[vault] extracted inline script to ${outFile} (${code.length} chars)`);
console.log('[vault] note: password was not printed');
