import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE = "I spent four hours renaming the file 'final' until it felt emotionally ready to be submitted.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE);
const written = readFileSync('/output/entry.txt', 'utf8');
if (written !== LINE || written.length < 1 || written.length > 120 || /[\r\n]/.test(written) || !written.trim()) {
  throw new Error('Invalid entry');
}
console.log(LINE.length);
