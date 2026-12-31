import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source = readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const line = source.split('\n').find(s => s.startsWith('const guides='));
assert.ok(line, 'curated guide list exists');
const guides = JSON.parse(line.slice('const guides='.length, -1));
assert.ok(guides.length > 0);
const ids = new Set();
for (const guide of guides) {
  assert.ok(!ids.has(guide.id), 'unique guide ID: ' + guide.id);
  ids.add(guide.id);
  assert.match(guide.pr, /^[0-9]+$/);
  assert.ok(guide.evidence?.upstreamTitle?.trim(), guide.id);
  assert.ok(guide.evidence?.upstreamAccount?.trim(), guide.id);
  assert.equal(guide.evidence.baseBranch, guide.version + '.0', guide.id);
  assert.ok(guide.evidence.reproduction?.trim(), guide.id);
  assert.match(guide.evidence.status, /verification pending/, guide.id);
  assert.ok(guide.details?.verify?.trim(), guide.id);
  assert.equal(guide.details.patchUrl, 'https://github.com/odoo/odoo/pull/' + guide.pr);
}
console.log('PASS: curated guides include upstream provenance and reproduction instructions.');
