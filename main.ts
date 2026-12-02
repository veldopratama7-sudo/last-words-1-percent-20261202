import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const line = "My dying words: it wasn't the apps that killed me, it was your screen time.";
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, 'utf8');
const back = readFileSync(`${out}/entry.txt`, 'utf8');
if (back !== line || back.includes('\n') || back.length > 200) throw new Error('entry failed the gate');
