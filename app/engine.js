// Bhasha Saathi learning engine. Pure functions: time and randomness are passed in,
// so everything here is easy to test and replay.

export const BOX_INTERVALS_MS = [
  0,                    // box 0: new, due now
  10 * 60 * 1000,       // box 1: 10 minutes
  24 * 3600 * 1000,     // box 2: 1 day
  3 * 24 * 3600 * 1000, // box 3: 3 days
  7 * 24 * 3600 * 1000, // box 4: 1 week
  21 * 24 * 3600 * 1000 // box 5: 3 weeks (learnt)
];
export const MAX_BOX = BOX_INTERVALS_MS.length - 1;

/** Seeded random numbers (mulberry32), so quizzes can be replayed in tests. */
export function makeRng(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function newCard(id) {
  return { id, box: 0, due: 0, seen: 0, right: 0 };
}

/** Leitner review: right answer moves the card up a box, wrong answer sends it back to box 1. */
export function review(card, correct, now) {
  const box = correct ? Math.min(card.box + 1, MAX_BOX) : 1;
  return {
    ...card,
    box,
    due: now + BOX_INTERVALS_MS[box],
    seen: card.seen + 1,
    right: card.right + (correct ? 1 : 0)
  };
}

/** Cards that are due, most overdue first; new cards (never seen) come after reviews. */
export function dueCards(cards, now, limit = 10) {
  const due = cards.filter((c) => c.due <= now);
  due.sort((a, b) => {
    const aNew = a.seen === 0, bNew = b.seen === 0;
    if (aNew !== bNew) return aNew ? 1 : -1;
    return a.due - b.due;
  });
  return due.slice(0, limit);
}

/** Make sure every phrase has a card, keeping saved progress. */
export function syncCards(saved, phraseIds) {
  const byId = new Map((saved || []).map((c) => [c.id, c]));
  return phraseIds.map((id) => byId.get(id) || newCard(id));
}

/** A multiple-choice question: the right answer plus wrong ones, preferring the same situation. */
export function buildQuestion(target, allPhrases, rng, choices = 3) {
  const others = allPhrases.filter((p) => p.id !== target.id && p.en !== target.en);
  const same = shuffle(others.filter((p) => p.topic === target.topic), rng);
  const rest = shuffle(others.filter((p) => p.topic !== target.topic), rng);
  const wrong = same.concat(rest).slice(0, choices - 1);
  return { target, options: shuffle([target, ...wrong], rng) };
}

/** Progress per situation: share of its phrases that reached box 3 or higher. */
export function topicProgress(cards, phrases) {
  const byId = new Map(cards.map((c) => [c.id, c]));
  const out = {};
  for (const p of phrases) {
    const t = (out[p.topic] ||= { total: 0, learnt: 0 });
    t.total += 1;
    if ((byId.get(p.id)?.box || 0) >= 3) t.learnt += 1;
  }
  return out;
}

/** Normalise text for comparing what the learner said with the phrase. */
export function normalise(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[?!.,।]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Similarity from 0 to 1, based on edit distance. */
export function similarity(a, b) {
  const x = [...normalise(a)], y = [...normalise(b)];
  if (!x.length && !y.length) return 1;
  const prev = Array.from({ length: y.length + 1 }, (_, i) => i);
  for (let i = 1; i <= x.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= y.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (x[i - 1] === y[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return 1 - prev[y.length] / Math.max(x.length, y.length);
}

/** Streak in days: counts consecutive local days with practice, ending today or yesterday. */
export function streak(practiceDays, todayKey) {
  const set = new Set(practiceDays);
  const day = (key, delta) => {
    const d = new Date(key + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  };
  let cursor = set.has(todayKey) ? todayKey : day(todayKey, -1);
  let n = 0;
  while (set.has(cursor)) { n += 1; cursor = day(cursor, -1); }
  return n;
}
