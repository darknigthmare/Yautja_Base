import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const research = name => read('data/research/customisation-' + name + '.20261218.json');
const manifest = research('production-manifest');
test('review manifest pins existing files', () => {
  for (const {path, blob_sha} of manifest.files) {
    const bytes = readFileSync(new URL('../' + path, import.meta.url));
    const hash = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    assert.equal(hash, blob_sha, path);
  }
});
test('component review covers each component exactly once', () => {
  const ids = research('consolidation-review').parts.map(x => x.id).sort();
  const coverage = ['subject-relations','subject-candidates-batch02','residual-review-batch03'].flatMap(n => research(n).rows.map(x => x.component_id)).sort();
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(coverage, ids);
  for (const x of research('consolidation-decisions').art_queue) assert.ok(ids.includes(x.id));
});
test('manufacturer review preserves keys and valid candidates', () => {
  const keys = research('manufacturer-classification').rows.map(x => x.key).sort();
  const ids = new Set(research('consolidation-review').parts.map(x => x.id));
  assert.equal(new Set(keys).size, keys.length);
  for (const n of ['bilingual-family-review','manufacturer-gap-review']) {
    const rows = research(n).rows;
    assert.deepEqual(rows.map(x => x.key).sort(), keys);
    for (const x of rows) {
      assert.equal(x.merge_authorized, false);
      for (const id of x.family_candidate_ids) assert.ok(ids.has(id), id);
    }
  }
});
test('original concepts remain review only', () => {
  for (const n of ['original-ornament-candidates','environment-trophy-supports','vehicle-ornaments','clan-heraldry','aging-state-templates']) {
    const d = research(n);
    assert.equal(d.status, 'review_only');
    assert.equal(new Set(d.rows.map(x => x.id)).size, d.rows.length);
    for (const x of d.rows) {
      assert.equal(x.origin, 'project_original');
      assert.equal(x.runtime_export, false);
      assert.equal(x.asset_generated, false);
    }
  }
});
