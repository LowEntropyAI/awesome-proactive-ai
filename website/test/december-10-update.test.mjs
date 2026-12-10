import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCatalog } from '../data.mjs';

const { papers, benchmarks } = loadCatalog();
const paper = id => papers.find(p => p.id === id);

test('December 10 scan separates unprompted initiative from standing requests', () => {
  assert.equal(paper('livecpr-proactive-mistake-correction').publishedAt, '2026-12-07');
  assert.equal(paper('livecpr-proactive-mistake-correction').role, 'core');
  assert.equal(paper('livecpr-proactive-mistake-correction').streaming, true);
  assert.equal(paper('coplay-game-companion').initiativeNote.kind, 'act');
  assert.equal(paper('egosos-offscreen-sound-alerts').release.data, 'Announced');
  assert.equal(paper('edit-recommendation-anticipation').publishedAt, '2026-11-16');
  assert.equal(paper('mirage-image-stream-pretraining').role, 'adjacent');
  assert.equal(paper('mirage-image-stream-pretraining').release.model, 'Available');
  assert.equal(paper('blip-live-jev-response-controller').release.code, 'Partial');
  assert.equal(paper('mathclarify-missing-information').initiativeNote.kind, 'ask');
  assert.equal(paper('memoro2-always-on-memory').streaming, false);
  assert.equal(paper('scaling-proactive-compute').role, 'supporting');
  assert.equal(paper('proact-vl2-open-ended-streaming').thumbnail.editorial, true);
  for (const name of ['LiveCPR', 'EgoSOS', 'CoPlayBench', 'DuplexWorld-Omni', 'JIT-Respond', 'DriveStreamBench', 'RetractBench', 'ρ-bench', 'MathClarify']) {
    assert.ok(benchmarks.some(b => b.name === name), name);
  }
});
