import { TOPICS, PHRASES, SCENES, phraseById } from './phrases.js';
import {
  makeRng, review, dueCards, syncCards, buildQuestion, topicProgress, similarity, streak
} from './engine.js';

const KEY = 'bhasha-saathi-v1';
const app = document.getElementById('app');
const rng = makeRng(Date.now() & 0xffffffff);

// ---------- saved state ----------
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
const saved = load();
const state = {
  cards: syncCards(saved.cards, PHRASES.map((p) => p.id)),
  days: saved.days || [],
  showRoman: saved.showRoman !== false
};
function save() {
  localStorage.setItem(KEY, JSON.stringify({ cards: state.cards, days: state.days, showRoman: state.showRoman }));
}
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
function markPractice() {
  const t = todayKey();
  if (!state.days.includes(t)) state.days.push(t);
}
function record(id, correct) {
  state.cards = state.cards.map((c) => (c.id === id ? review(c, correct, Date.now()) : c));
  markPractice();
  save();
}

// ---------- speech ----------
let knVoice = null;
function findVoice() {
  if (!('speechSynthesis' in window)) return;
  knVoice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('kn')) || null;
}
findVoice();
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { findVoice(); };

function speak(text) {
  if (!knVoice) {
    toast('No Kannada voice on this device yet. Read the romanised line aloud instead.');
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = knVoice; u.lang = knVoice.lang; u.rate = 0.8;
  speechSynthesis.speak(u);
}

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error('Speech input is not supported in this browser. Try Chrome.'));
    const r = new Recognition();
    r.lang = 'kn-IN'; r.maxAlternatives = 3; r.interimResults = false;
    r.onresult = (e) => resolve([...e.results[0]].map((a) => a.transcript));
    r.onerror = (e) => reject(new Error(e.error === 'network' ? 'Speech check needs internet.' : `Mic error: ${e.error}`));
    r.onend = () => resolve([]);
    r.start();
  });
}

// ---------- helpers ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
function phraseLine(p, { big = false } = {}) {
  return `<div class="kn ${big ? 'big' : ''}" lang="kn">${esc(p.kn)}</div>
    ${state.showRoman ? `<div class="tr">${esc(p.tr)}</div>` : ''}`;
}
const speakBtn = (p) => `<button class="icon" data-speak="${p.id}" aria-label="Play ${esc(p.en)}">🔊</button>`;

// ---------- views ----------
function home() {
  const prog = topicProgress(state.cards, PHRASES);
  const due = dueCards(state.cards, Date.now(), 999).filter((c) => c.seen > 0).length;
  const learnt = state.cards.filter((c) => c.box >= 3).length;
  const s = streak(state.days, todayKey());
  app.innerHTML = `
    <section class="hero">
      <h1>Bhasha Saathi <span lang="kn">ಭಾಷಾ ಸಾಥಿ</span></h1>
      <p>Kannada for your first month in Bengaluru. Learn the lines you need for autos, shops, the landlord and the darshini.</p>
      <div class="stats">
        <div><b>${s}</b><span>day streak</span></div>
        <div><b>${learnt}/${PHRASES.length}</b><span>phrases learnt</span></div>
        <div><b>${due}</b><span>due for review</span></div>
      </div>
      <button class="primary" data-go="practice">${due ? `Review ${Math.min(due, 10)} due phrases` : 'Start a 10-phrase practice'}</button>
    </section>
    <h2>Situations</h2>
    <div class="grid">
      ${TOPICS.map((t) => {
        const p = prog[t.id];
        const pct = Math.round((100 * p.learnt) / p.total);
        return `<button class="card" data-topic="${t.id}">
          <span class="emoji">${t.icon}</span><b>${esc(t.name)}</b><small>${esc(t.blurb)}</small>
          <span class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></span>
          <small>${p.learnt}/${p.total} learnt</small></button>`;
      }).join('')}
    </div>
    <h2>Role-play</h2>
    <div class="grid">
      ${SCENES.map((sc) => `<button class="card scene" data-scene="${sc.id}">
        <span class="emoji">${TOPICS.find((t) => t.id === sc.topic).icon}</span><b>${esc(sc.title)}</b>
        <small>${sc.turns.length} steps</small></button>`).join('')}
    </div>
    <label class="toggle"><input type="checkbox" id="roman" ${state.showRoman ? 'checked' : ''}> Show romanised reading</label>
    ${knVoice ? '' : '<p class="note">Tip: this device has no Kannada voice, so 🔊 stays quiet. On Android or ChromeOS a Kannada voice usually works out of the box.</p>'}`;
}

function topic(id) {
  const t = TOPICS.find((x) => x.id === id);
  const list = PHRASES.filter((p) => p.topic === id);
  app.innerHTML = `
    <button class="back" data-go="home">← Home</button>
    <h1>${t.icon} ${esc(t.name)}</h1>
    <ul class="phrases">
      ${list.map((p) => `<li>${speakBtn(p)}<div>${phraseLine(p)}<div class="en">${esc(p.en)}</div></div>
        <button class="icon" data-say="${p.id}" aria-label="Say it and check">🎙️</button></li>`).join('')}
    </ul>
    <button class="primary" data-practice-topic="${id}">Practise these</button>`;
}

let session = null;
function startPractice(topicId) {
  let ids;
  if (topicId) {
    ids = PHRASES.filter((p) => p.topic === topicId).map((p) => p.id);
  } else {
    ids = dueCards(state.cards, Date.now(), 10).map((c) => c.id);
    if (!ids.length) ids = state.cards.slice().sort((a, b) => a.due - b.due).slice(0, 10).map((c) => c.id);
  }
  session = { ids, i: 0, right: 0 };
  question();
}

function question() {
  if (session.i >= session.ids.length) return done();
  const target = phraseById.get(session.ids[session.i]);
  const q = buildQuestion(target, PHRASES, rng);
  const knToEn = session.i % 2 === 0;
  app.innerHTML = `
    <button class="back" data-go="home">← Home</button>
    <p class="count">${session.i + 1} / ${session.ids.length}</p>
    <div class="prompt">
      ${knToEn ? `${speakBtn(target)}${phraseLine(target, { big: true })}<p>What does this mean?</p>`
               : `<div class="en big">${esc(target.en)}</div><p>How do you say this in Kannada?</p>`}
    </div>
    <div class="options">
      ${q.options.map((o) => `<button class="option" data-answer="${o.id}">
        ${knToEn ? esc(o.en) : phraseLine(o)}</button>`).join('')}
    </div>`;
  if (knToEn) speakIfPossible(target);
}
function speakIfPossible(p) { if (knVoice) speak(p.kn); }

function answer(id, btn) {
  const target = phraseById.get(session.ids[session.i]);
  const ok = id === target.id;
  record(target.id, ok);
  if (ok) session.right += 1;
  document.querySelectorAll('.option').forEach((b) => {
    b.disabled = true;
    if (b.dataset.answer === target.id) b.classList.add('right');
  });
  if (!ok) btn.classList.add('wrong');
  const fb = document.createElement('div');
  fb.className = `feedback ${ok ? 'ok' : 'no'}`;
  fb.innerHTML = `${ok ? 'Sari! (Correct)' : 'Not quite.'} ${phraseLine(target)} <div class="en">${esc(target.en)}</div>
    <button class="primary" data-next>Next</button>`;
  app.appendChild(fb);
  fb.querySelector('[data-next]').focus();
}

function done() {
  const n = session.ids.length;
  app.innerHTML = `
    <section class="hero">
      <h1>${session.right === n ? 'Tumba chennaagide! 🎉' : 'Session done'}</h1>
      <p>You got ${session.right} of ${n} right. Phrases you missed come back in 10 minutes; the ones you knew come back later.</p>
      <button class="primary" data-go="home">Back home</button>
    </section>`;
  session = null;
}

let scene = null;
function startScene(id) {
  scene = { sc: SCENES.find((s) => s.id === id), i: 0, log: [] };
  sceneTurn();
}
function sceneTurn() {
  const { sc, i, log } = scene;
  if (i >= sc.turns.length) {
    markPractice(); save();
    app.innerHTML = `<button class="back" data-go="home">← Home</button><h1>${esc(sc.title)}</h1>
      <div class="chat">${log.join('')}</div>
      <div class="feedback ok">Scene complete. You handled it in Kannada! <button class="primary" data-go="home">Back home</button></div>`;
    return;
  }
  const turn = sc.turns[i];
  const target = phraseById.get(turn.reply);
  if (turn.them) {
    const them = phraseById.get(turn.them);
    log.push(`<div class="bubble them">${speakBtn(them)}${phraseLine(them)}</div>`);
  }
  const pool = PHRASES.filter((p) => !(turn.avoid || []).includes(p.id));
  const q = buildQuestion(target, pool, rng);
  app.innerHTML = `<button class="back" data-go="home">← Home</button>
    <h1>${esc(sc.title)}</h1>
    <div class="chat">${log.join('')}</div>
    <p class="hint">${esc(turn.hint)}${turn.say ? ' ' + esc(turn.say) : ''}</p>
    <div class="options">${q.options.map((o) => `<button class="option" data-scene-answer="${o.id}">${phraseLine(o)}</button>`).join('')}</div>`;
  if (turn.them) speakIfPossible(phraseById.get(turn.them));
}
function sceneAnswer(id, btn) {
  const turn = scene.sc.turns[scene.i];
  const target = phraseById.get(turn.reply);
  const ok = id === target.id;
  record(target.id, ok);
  if (!ok) {
    btn.classList.add('wrong'); btn.disabled = true;
    toast(`Hint: "${target.en}"`);
    return;
  }
  scene.log.push(`<div class="bubble me">${phraseLine(target)}<div class="en">${esc(target.en)}</div></div>`);
  scene.i += 1;
  speakIfPossible(target);
  sceneTurn();
}

async function sayCheck(id, btn) {
  const p = phraseById.get(id);
  btn.textContent = '👂';
  try {
    const heard = await listen();
    const best = Math.max(0, ...heard.map((h) => similarity(h, p.kn)));
    const ok = best >= 0.6;
    record(id, ok);
    toast(heard.length
      ? `${ok ? 'Sari! ' : 'Try again. '}Heard: "${heard[0]}" (${Math.round(best * 100)}% match)`
      : 'Did not catch that. Try again closer to the mic.');
  } catch (e) {
    toast(e.message);
  } finally {
    btn.textContent = '🎙️';
  }
}

// ---------- events ----------
app.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.speak) return speak(phraseById.get(d.speak).kn);
  if (d.say) return sayCheck(d.say, b);
  if (d.go === 'home') return home();
  if (d.go === 'practice') return startPractice(null);
  if (d.topic) return topic(d.topic);
  if (d.practiceTopic) return startPractice(d.practiceTopic);
  if (d.answer) return answer(d.answer, b);
  if (d.next !== undefined) { session.i += 1; return question(); }
  if (d.scene) return startScene(d.scene);
  if (d.sceneAnswer) return sceneAnswer(d.sceneAnswer, b);
});
app.addEventListener('change', (e) => {
  if (e.target.id === 'roman') { state.showRoman = e.target.checked; save(); }
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
home();
