// Regulile jocului. Rulează pe telefonul gazdei; celelalte telefoane primesc doar starea publică (S).
import { WORDS, CORE, DECK } from "./words.js";

export const MAX_PLAYERS = 16, NAME = 14;
const PICK = 17000, REVEAL = 11000, AWAY = 11000, BEAT = 2000, TALK = 70;
export const STOP = "."; // desparte propozițiile în ce s-a zis
const LEVELS = [["usor", 1], ["mediu", 1.5], ["greu", 2]];

// ---------- potrivirea cuvintelor ----------
export const plain = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const norm = s => plain(s).replace(/[^a-z0-9]+/g, "");

const ENDINGS = [
  [/[^aeiou]$/, 0, ["ul", "ului", "i", "ii", "e", "ele", "uri", "urile"]],
  [/u$/, 0, ["l", "lui"]], [/u$/, 1, ["i", "ii"]],
  [/e$/, 0, ["le", "a"]], [/e$/, 1, ["i", "ii", "ile"]],
  [/a$/, 0, ["ua"]], [/a$/, 1, ["e", "i", "ele", "ile"]],
  [/[io]$/, 0, ["i", "ul"]]
];
// „câine” acceptă și „câinele”, „câini”, „caine”, „un câine”
export function forms(word) {
  const t = norm(word), out = new Set([t]);
  for (const [end, cut, adds] of ENDINGS) if (end.test(t)) for (const a of adds) out.add(t.slice(0, t.length - cut) + a);
  return out;
}
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
export function judge(guess, accepted) {
  const tries = [norm(guess), norm(plain(guess).trim().replace(/^(un|o|niste|e|este)\s+/, ""))].filter(Boolean);
  let near = false;
  for (const word of accepted) {
    const ok = forms(word), t = norm(word), room = t.length >= 7 ? 2 : t.length >= 4 ? 1 : 0;
    for (const g of tries) {
      if (ok.has(g)) return "ok";
      if (distance(g, t) <= room) near = true;
    }
  }
  return near ? "near" : "no";
}

// ---------- cuvintele permise ----------
export function clash(a, b) {
  a = norm(a); b = norm(b);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return i >= Math.min(4, a.length, b.length) || (a.length > 2 && b.includes(a)) || (b.length > 2 && a.includes(b));
}
// Ultima propoziție poate fi goală: abia începe
export const phrases = talk => talk.reduce((all, w) => { if (w === STOP) all.push([]); else all.at(-1).push(w); return all; }, [[]]);
export const shuffle = (list, rnd = Math.random) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const OWN = 8, MORE = 8, core = new Set(CORE.flat());
const common = (word, have, n, rnd) => shuffle(DECK.filter(w => !have.includes(w) && !word.a.some(a => clash(w, a))), rnd).slice(0, n);
// Întâi toate indiciile secretului (completate doar dacă sunt prea puține), apoi baza
export function deal(word, rnd) {
  const own = shuffle([...new Set(word.c)].filter(w => !core.has(w) && !word.a.some(a => clash(w, a))), rnd);
  return [[...own, ...common(word, own, Math.max(0, OWN - own.length), rnd)],
    ...CORE.map(row => row.filter(w => norm(w).length < 4 || !word.a.some(a => norm(a).includes(norm(w)))))];
}

// ---------- starea ----------
export const fresh = id => ({
  e: 1, v: 0, t: 0, host: id, ph: "lobby", opt: { rounds: 2, time: 90, level: "mix" },
  pl: [], ord: [], r: 0, turn: 0, who: "", end: 0, dur: 0,
  got: [], feed: [], fn: 0, mix: 0, talk: [], tn: 0, mult: 1, hint: "", word: "", why: "", gain: {}, best: {}
});
// Care stare e mai nouă, chiar dacă două telefoane se cred gazdă
export const newer = (a, b) => a.e !== b.e ? a.e > b.e : a.host !== b.host ? a.host < b.host : a.v > b.v;

export class Host {
  constructor({ id, S, X, send, publish, now = Date.now, rnd = Math.random }) {
    this.id = id;
    this.S = S || fresh(id);
    this.X = X || { used: [], opts: [], word: null, start: 0 };
    Object.assign(this, { send, publish, now, rnd });
    this.seen = {}; this.last = {}; this.out = new Set(); this.beat = now();
    for (const p of this.S.pl) this.seen[p.id] = p.on ? now() : -1e15;
  }
  // Un jucător preia jocul când gazda a dispărut
  static takeover(old, deps) {
    const S = structuredClone(old);
    S.e++; S.host = deps.id;
    const h = new Host({ ...deps, S });
    if (S.ph === "pick" || S.ph === "play") {
      for (const p of S.pl) p.s -= S.gain[p.id] || 0;
      S.ord.unshift(S.who);
      h.nextTurn();
    } else h.touch();
    return h;
  }

  p(id) { return this.S.pl.find(p => p.id === id); }
  online() { return this.S.pl.filter(p => p.on); }
  guessers() { return this.S.pl.filter(p => p.on && p.id !== this.S.who); }
  touch() {
    if (this.dirty) return;
    this.dirty = true;
    queueMicrotask(() => { this.dirty = false; this.flush(); });
  }
  flush() { const { S } = this; S.t = this.now(); S.v = Math.max(S.v + 1, S.t); this.publish(S); }

  // ---------- mesaje de la jucători ----------
  msg(m) {
    if (!m || typeof m.id !== "string" || m.id.length > 24) return;
    if (m.t === "hi") return this.hello(m);
    const { S } = this, p = this.p(m.id);
    if (!p) return;
    this.seen[p.id] = this.now();
    if (m.t === "bye") return this.leave(p);
    if (m.t === "g") return this.guess(m, p);
    if (m.turn !== S.turn || p.id !== S.who) return;
    if (m.t === "pick" && S.ph === "pick") this.choose(m.i);
    if (m.t === "say" && S.ph === "play") this.talk(m);
    if (m.t === "more" && S.ph === "play" && S.mix) {
      const { X } = this, own = X.hand[0];
      S.mix = 0; own.push(...common(X.word, own, MORE, this.rnd));
      this.secret(p.id); this.touch();
    }
    if (m.t === "hot" && S.ph === "play") { const f = S.feed.find(f => f.n === m.n && f.x); if (f) { f.h = f.h ? 0 : 1; this.touch(); } }
    if (m.t === "stop" && S.ph === "play") this.endTurn("renunt");
  }
  hello(m) {
    const { S } = this;
    if (this.out.has(m.id)) return this.send(m.id, { t: "no", why: "scos" });
    const name = String(m.n || "").replace(/\s+/g, " ").trim().slice(0, NAME) || "Cineva";
    const look = (Array.isArray(m.l) ? m.l : []).slice(0, 4).map(x => (x | 0) & 31);
    let p = this.p(m.id);
    if (!p) {
      const back = S.pl.find(q => !q.on && norm(q.n) === norm(name));
      if (back) { this.rename(back.id, m.id); p = back; }
      else if (S.pl.length >= MAX_PLAYERS) return this.send(m.id, { t: "no", why: "plin" });
      else {
        p = { id: m.id, n: this.freeName(name), l: this.freeLook(look, m.id), s: 0, on: 1, a: name };
        S.pl.push(p);
        if (S.r) S.ord.splice(Math.floor(this.rnd() * (S.ord.length + 1)), 0, p.id);
      }
      this.touch();
    } else if (p.a !== name || (S.ph === "lobby" && look.length && look.join() !== (p.w || ""))) {
      if (p.a !== name) { p.a = name; p.n = this.freeName(name, p.id); }
      p.l = this.freeLook(look, p.id);
      this.touch();
    }
    p.w = look.join();
    if (!p.on) { p.on = 1; this.touch(); }
    this.seen[p.id] = this.now();
    this.secret(p.id);
  }
  freeName(name, id) {
    const taken = n => this.S.pl.some(p => p.id !== id && norm(p.n) === norm(n));
    let n = name;
    for (let i = 2; taken(n); i++) n = name.slice(0, NAME - 2) + " " + i;
    return n;
  }
  freeLook(l, id) {
    const taken = new Set(this.S.pl.filter(p => p.id !== id).map(p => p.l[1]));
    const look = [l[0] | 0, (l[1] | 0) % 10, l[2] | 0, l[3] | 0];
    for (let i = 0; i < 10 && taken.has(look[1]); i++) look[1] = (look[1] + 3) % 10;
    return look;
  }
  rename(a, b) {
    const { S } = this, f = id => id === a ? b : id;
    S.pl.forEach(p => { p.id = f(p.id); });
    S.ord = S.ord.map(f); S.who = f(S.who);
    S.got.forEach(g => { g.id = f(g.id); }); S.feed.forEach(g => { g.i = f(g.i); });
    if (a in S.gain) { S.gain[b] = S.gain[a]; delete S.gain[a]; }
  }
  leave(p) {
    if (this.S.ph === "lobby") this.S.pl = this.S.pl.filter(q => q !== p);
    p.on = 0; this.seen[p.id] = -1e15;
    this.touch();
  }
  // Ce are voie să știe doar un anumit jucător
  secret(id) {
    const { S, X } = this;
    if (S.ph === "pick" && id === S.who) this.send(id, { t: "opts", turn: S.turn, o: X.opts.map(o => ({ w: o.w, l: o.l, m: o.m })) });
    if (S.ph === "play" && (id === S.who || S.got.some(g => g.id === id))) this.send(id, { t: "word", turn: S.turn, w: X.word.w, ...id === S.who && { hand: X.hand } });
  }

  // ---------- comenzile gazdei ----------
  set(opt) { Object.assign(this.S.opt, opt); this.touch(); }
  kick(id) {
    const { S } = this;
    this.out.add(id);
    S.pl = S.pl.filter(p => p.id !== id); S.ord = S.ord.filter(x => x !== id);
    this.send(id, { t: "no", why: "scos" });
    this.touch();
  }
  start() {
    const { S } = this;
    if (S.ph !== "lobby" || this.online().length < 2) return;
    S.pl = S.pl.filter(p => p.on);
    S.pl.forEach(p => { p.s = 0; });
    S.r = 0; S.ord = []; S.best = {}; S.who = "";
    this.nextTurn();
  }
  again() {
    const { S } = this;
    S.pl = S.pl.filter(p => p.on); S.pl.forEach(p => { p.s = 0; });
    Object.assign(S, { ph: "lobby", r: 0, ord: [], who: "", got: [], feed: [], talk: [], tn: 0, word: "", hint: "", gain: {}, end: 0 });
    this.touch();
  }

  // ---------- tura ----------
  nextTurn() {
    const { S, X } = this;
    let id;
    do id = S.ord.shift(); while (id && !this.p(id)?.on);
    if (!id) {
      if (S.r >= S.opt.rounds) { S.ph = "final"; S.end = 0; return this.touch(); }
      S.r++;
      S.ord = shuffle(this.online().map(p => p.id), this.rnd);
      if (S.ord.length > 1 && S.ord[0] === S.who) S.ord.push(S.ord.shift());
      return this.nextTurn();
    }
    const now = this.now();
    Object.assign(S, { ph: "pick", turn: S.turn + 1, who: id, got: [], feed: [], talk: [], tn: 0, mix: 0, mult: 1, hint: "", word: "", why: "", gain: {}, dur: PICK, end: now + PICK });
    X.word = null; X.hand = [];
    const mix = S.opt.level === "mix";
    X.opts = mix ? LEVELS.map(([l, m]) => this.draw(l, m, [])) : [];
    while (X.opts.length < 3) X.opts.push(this.draw(S.opt.level, 1, X.opts));
    this.secret(id);
    this.touch();
  }
  draw(level, m, not) {
    const { X } = this, free = () => WORDS[level].filter(w => !X.used.includes(w.a[0]) && !not.some(o => o.w === w.a[0]));
    let pool = free();
    if (!pool.length) { const all = new Set(WORDS[level].map(w => w.a[0])); X.used = X.used.filter(w => !all.has(w)); pool = free(); }
    const { a, c } = pool[Math.floor(this.rnd() * pool.length)];
    return { w: a[0], a, c, l: level, m };
  }
  choose(i) {
    const { S, X } = this, o = X.opts[i | 0] || X.opts[0], now = this.now();
    X.word = o; X.used.push(o.w); X.start = now; X.hand = deal(o, this.rnd);
    const letters = [...o.w].flatMap((c, i) => /[\s-]/.test(c) ? [] : [i]);
    X.show = [letters[0], ...shuffle(letters.slice(1), this.rnd)];
    Object.assign(S, { ph: "play", mult: o.m, mix: 1, hint: this.hint(1), dur: S.opt.time * 1000, end: now + S.opt.time * 1000 });
    this.secret(S.who);
    this.touch();
  }
  // Cine vorbește trimite de fiecare dată tot ce a legat până acum, ca un mesaj pierdut să nu strice nimic.
  // Trec doar cuvintele pe care le-a primit.
  talk(m) {
    const { S, X } = this, n = m.n | 0;
    if (n <= S.tn || !Array.isArray(m.x)) return;
    const allowed = new Set([STOP, ...(X.hand || []).flat(), ...S.talk]);
    S.talk = m.x.filter(w => allowed.has(w)).slice(-TALK);
    S.tn = n;
    this.touch();
  }
  guess(m, p) {
    const { S, X } = this, last = this.last[p.id] ||= [], same = last.find(r => r.turn === m.turn && r.k === m.k);
    if (same) return this.send(p.id, same);
    const reply = { t: "r", turn: m.turn, k: m.k, res: "late" };
    const text = String(m.x || "").replace(/\s+/g, " ").trim().slice(0, 40);
    if (m.turn === S.turn && S.ph === "play" && p.id !== S.who && text && !S.got.some(g => g.id === p.id)) {
      reply.res = judge(text, X.word.a);
      if (reply.res === "ok") this.hit(p, reply);
      else if (reply.res === "near") this.send(S.who, { t: "near", turn: S.turn, id: p.id });
      else this.say({ i: p.id, x: text });
    }
    last.push(reply);
    if (last.length > 8) last.shift();
    this.send(p.id, reply);
    this.touch();
  }
  // Numărul de litere se vede de la început; apoi apar, pe rând, cel mult trei litere (niciodată peste jumătate)
  hint(left) {
    const { X } = this, n = Math.min(left > .6 ? 0 : left > .35 ? 1 : left > .15 ? 2 : 3, Math.floor(X.show.length / 2));
    const shown = X.show.slice(0, n);
    return [...X.word.w].map((c, i) => /[\s-]/.test(c) || shown.includes(i) ? c : "_").join("");
  }
  say(item) { this.S.feed.push({ ...item, n: ++this.S.fn }); this.S.feed = this.S.feed.slice(-14); }
  hit(p, reply) {
    const { S, X } = this, now = this.now(), left = Math.max(0, S.end - now) / S.dur;
    const pts = Math.round((50 + 50 * left) * S.mult), share = Math.max(1, Math.round(pts / Math.max(1, this.guessers().length)));
    S.got.push({ id: p.id, p: pts, ms: now - X.start });
    this.give(p, pts);
    const teller = this.p(S.who);
    if (teller) this.give(teller, share);
    this.say({ i: p.id, p: pts });
    reply.p = pts; reply.pos = S.got.length;
    this.secret(p.id);
    if (this.guessers().every(q => S.got.some(g => g.id === q.id))) this.endTurn("toti");
  }
  give(p, pts) { p.s += pts; this.S.gain[p.id] = (this.S.gain[p.id] || 0) + pts; }
  endTurn(why) {
    const { S, X } = this, w = X.word.w, first = S.got[0], n = Math.max(this.guessers().length, S.got.length);
    if (first && (!S.best.fast || first.ms < S.best.fast.ms)) S.best.fast = { id: first.id, ms: first.ms, w };
    const told = S.gain[S.who] || 0;
    if (told && (!S.best.told || told > S.best.told.p)) S.best.told = { id: S.who, p: told, w, k: S.got.length, n, x: phrases(S.talk).filter(p => p.length).at(-1)?.join(" ") || "" };
    Object.assign(S, { ph: "reveal", word: w, why, hint: "", dur: REVEAL, end: this.now() + REVEAL });
    this.touch();
  }
  next() { if (this.S.ph === "reveal" && this.online().length > 1) this.nextTurn(); }

  // ---------- ceasul (de câteva ori pe secundă) ----------
  tick() {
    const { S, X } = this, now = this.now(), gap = now - this.beat;
    this.beat = now;
    if (gap > 3000) { // telefonul gazdei a dormit: jocul a stat pe loc
      for (const id in this.seen) this.seen[id] += gap;
      if (S.end) { S.end += gap; X.start += gap; }
      this.touch();
    }
    for (const p of S.pl) {
      const on = p.id === this.id || now - (this.seen[p.id] ?? 0) < AWAY ? 1 : 0;
      if (on !== p.on) { p.on = on; this.touch(); }
    }
    if (S.ph === "pick" && now >= S.end) {
      if (this.p(S.who)?.on) this.choose(Math.floor(this.rnd() * 3)); else this.nextTurn();
    } else if (S.ph === "pick" && !this.p(S.who)) this.nextTurn();
    else if (S.ph === "play") {
      const hint = this.hint((S.end - now) / S.dur);
      const g = this.guessers();
      if (now >= S.end) this.endTurn("timp");
      else if (g.length && g.every(q => S.got.some(x => x.id === q.id))) this.endTurn("toti");
      else if (hint !== S.hint) { S.hint = hint; this.touch(); }
    } else if (S.ph === "reveal" && now >= S.end) {
      if (this.online().length > 1) this.nextTurn(); else { S.end = now + 3000; this.touch(); }
    }
    if (now - S.t > BEAT) this.flush();
  }
}
