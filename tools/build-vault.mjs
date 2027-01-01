#!/usr/bin/env node
/**
 * Build encrypted vault.js from a local source file (default: database.src.js).
 * Usage:
 *   node tools/build-vault.mjs --in database.src.js --pass "YOUR_PASS"
 *
 * Notes:
 * - Does NOT print the password.
 * - Writes window.__DC_VAULT__ (base64 blob) to vault.js
 * - Payload format v2 matches index.html decryptor.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

function arg(name, fallback = null) {
  const i = process.argv.indexOf(name);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  if (!v || v.startsWith('--')) return fallback;
  return v;
}

const inFile = arg('--in', 'database.src.js');
const outFile = arg('--out', 'vault.js');
const pass = arg('--pass', process.env.DC_VAULT_PASS || '184645954');
const iterations = Number(arg('--iterations', '600000'));

if (!pass) {
  console.error('Missing password. Use --pass "..." or DC_VAULT_PASS env var.');
  process.exit(1);
}
if (!fs.existsSync(inFile)) {
  console.error(`Input file not found: ${inFile}`);
  process.exit(1);
}
if (!Number.isFinite(iterations) || iterations < 100000) {
  console.error('Invalid iterations (min 100000).');
  process.exit(1);
}

const dbCode = fs.readFileSync(inFile, 'utf8');
const html = '<div id="main-screen" style="display:block;">' +
  '<div class="terminal-header">СЛУЖБА ВНУТРЕННЕЙ БЕЗОПАСНОСТИ // DELTA CORP // АРХИВ ЛИЧНЫХ ДЕЛ СВБ</div>' +
  '<div id="db-mount-point"></div>' +
  '<div class="terminal-footer">Delta Corp // Уровень допуска подтверждён // Канал зашифрован</div>' +
  '</div>';

const payload = JSON.stringify({
  v: 2,
  scripts: [{ type: 'inline', code: dbCode }],
  html
});

const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const label = Buffer.from('DELTA_CORP_ISB_SALT_2027::V2', 'utf8');
const labelHash = crypto.createHash('sha256').update(label).digest().subarray(0, 16);
const mixedSalt = Buffer.alloc(16);
for (let i = 0; i < 16; i++) mixedSalt[i] = salt[i] ^ labelHash[i];

const key = crypto.pbkdf2Sync(pass, mixedSalt, iterations, 32, 'sha256');
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const enc = Buffer.concat([cipher.update(payload, 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();
const packed = Buffer.concat([salt, iv, tag, enc]);
const b64 = packed.toString('base64');

fs.writeFileSync(outFile, `window.__DC_VAULT__="${b64}";\n`, 'utf8');

const relIn = path.relative(process.cwd(), inFile) || inFile;
const relOut = path.relative(process.cwd(), outFile) || outFile;
console.log(`[vault] built ${relOut} from ${relIn}`);
console.log(`[vault] payload chars: ${payload.length}, packed bytes: ${packed.length}, iterations: ${iterations}`);
console.log('[vault] note: password was not printed');
