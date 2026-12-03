// Content checks that go beyond the schema. Run with `npm run check:content`.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

let failed = false;
const fail = (m) => { console.error('✗ ' + m); failed = true; };
const ok = (m) => console.log('✓ ' + m);

// 1. Compliance review date — forces an annual re-check of contribution limits.
const comp = readFileSync('src/content/compliance/compliance.yaml', 'utf8');
const review = comp.match(/^reviewBy:\s*(\S+)/m)?.[1];
if (!review) fail('compliance.yaml has no reviewBy date');
else if (new Date(review) < new Date()) {
  fail(`Compliance wording was due for review on ${review}. The Financial Agent must confirm the contribution limit and rules, then update reviewBy.`);
} else ok(`Compliance wording current (next review ${review})`);

// 2. One spelling of the party name in editable content.
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const offenders = walk('src/content')
  .filter((f) => !f.includes('compliance') && /\.(md|ya?ml)$/.test(f))
  .filter((f) => /Centre BC(?!\w)/.test(readFileSync(f, 'utf8').replace(/^#.*$/gm, '')));
if (offenders.length) fail(`"Centre BC" (with a space) used in: ${offenders.join(', ')} — use "CentreBC"`);
else ok('Party name spelled consistently');

if (failed) process.exit(1);
