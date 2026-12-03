// Fails if an AI-drafted change touches anything outside the content it may edit.
// Usage: node scripts/check-ai-scope.mjs changed-files.txt
import { readFileSync } from 'node:fs';

const ALLOWED = [/^src\/content\//];
const FORBIDDEN = [
  /^src\/content\/compliance\//, // Financial Agent only
  /^src\/content\/site\/applications\.yaml$/, // where money and data go
  /^src\/content\/pages\/privacy\.md$/, // Party Secretary only
];

const files = readFileSync(process.argv[2], 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
const bad = files.filter((f) => !ALLOWED.some((r) => r.test(f)) || FORBIDDEN.some((r) => r.test(f)));

if (bad.length) {
  console.error('\nThe AI editor changed files it is not allowed to edit:\n  ' + bad.join('\n  '));
  console.error('\nA human with the right role must make these changes.');
  process.exit(1);
}
console.log(`OK — ${files.length} file(s), all within editable content.`);
