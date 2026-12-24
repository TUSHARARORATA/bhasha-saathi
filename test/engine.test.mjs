import test from 'node:test';
import assert from 'node:assert/strict';
import {
  makeRng, newCard, review, dueCards, syncCards, buildQuestion, topicProgress, similarity, streak, MAX_BOX, BOX_INTERVALS_MS
} from '../app/engine.js';
import { PHRASES, SCENES, TOPICS, phraseById } from '../app/phrases.js';

test('right answers climb boxes, wrong answer drops to box 1', () => {
  let c = newCard('x');
  c = review(c, true, 1000);
  assert.equal(c.box, 1); assert.equal(c.due, 1000 + BOX_INTERVALS_MS[1]);
  for (let i = 0; i < 10; i++) c = review(c, true, 1000);
  assert.equal(c.box, MAX_BOX);
  c = review(c, false, 5000);
  assert.equal(c.box, 1); assert.equal(c.seen, 12); assert.equal(c.right, 11);
});

test('due cards: reviews before new cards, most overdue first, limit respected', () => {
  const cards = [{ ...newCard('n1') }, { id: 'r1', box: 2, due: 50, seen: 2, right: 1 },
    { id: 'r2', box: 2, due: 10, seen: 2, right: 2 }, { id: 'later', box: 3, due: 999, seen: 1, right: 1 }];
  assert.deepEqual(dueCards(cards, 100).map((c) => c.id), ['r2', 'r1', 'n1']);
  assert.equal(dueCards(cards, 100, 1).length, 1);
});

test('syncCards keeps progress and adds new phrases', () => {
  const out = syncCards([{ id: 'a', box: 4, due: 1, seen: 3, right: 3 }, { id: 'gone', box: 1 }], ['a', 'b']);
  assert.equal(out.length, 2); assert.equal(out[0].box, 4); assert.equal(out[1].box, 0);
});

test('questions are seeded, contain the answer once, and have no duplicate meanings', () => {
  for (const p of PHRASES) {
    const q1 = buildQuestion(p, PHRASES, makeRng(7));
    const q2 = buildQuestion(p, PHRASES, makeRng(7));
    assert.deepEqual(q1.options.map((o) => o.id), q2.options.map((o) => o.id));
    assert.equal(q1.options.length, 3);
    assert.equal(q1.options.filter((o) => o.id === p.id).length, 1);
    assert.equal(new Set(q1.options.map((o) => o.en)).size, 3);
  }
});

test('phrase data is complete and scenes point at real phrases', () => {
  const ids = new Set();
  for (const p of PHRASES) {
    assert.ok(p.kn && p.tr && p.en, p.id);
    assert.ok(/[\u0C80-\u0CFF]/.test(p.kn), `${p.id} has Kannada script`);
    assert.ok(TOPICS.some((t) => t.id === p.topic), p.id);
    assert.ok(!ids.has(p.id)); ids.add(p.id);
  }
  for (const s of SCENES) for (const t of s.turns) {
    assert.ok(phraseById.has(t.reply), `${s.id} reply ${t.reply}`);
    if (t.them) assert.ok(phraseById.has(t.them), `${s.id} them ${t.them}`);
  }
});

test('topic progress counts box 3+ as learnt', () => {
  const cards = syncCards([], PHRASES.map((p) => p.id)).map((c) => (c.id === 'b1' ? { ...c, box: 3 } : c));
  const prog = topicProgress(cards, PHRASES);
  assert.equal(prog.basics.learnt, 1);
  assert.equal(prog.auto.learnt, 0);
});

test('speech similarity ignores punctuation and spacing', () => {
  assert.equal(similarity('ಇದು ಎಷ್ಟು?', 'ಇದು  ಎಷ್ಟು'), 1);
  assert.ok(similarity('ಇದು ಎಷ್ಟು', 'ಇದು ಎಸ್ಟು') > 0.6);
  assert.ok(similarity('ನಮಸ್ಕಾರ', 'ಬಿಲ್ ಕೊಡಿ') < 0.4);
});

test('streak counts consecutive days ending today or yesterday', () => {
  assert.equal(streak(['2026-12-22', '2026-12-23', '2026-12-24'], '2026-12-24'), 3);
  assert.equal(streak(['2026-12-22', '2026-12-23'], '2026-12-24'), 2);
  assert.equal(streak(['2026-12-20'], '2026-12-24'), 0);
  assert.equal(streak(['2026-12-31', '2027-01-01'], '2027-01-01'), 2);
});
