import test from "node:test";
import assert from "node:assert/strict";
import { Host, judge, deal, clash, newer, norm, fresh, phrases } from "../js/game.js";
import { WORDS, CORE } from "../js/words.js";

function room(names, opt = {}) {
  let t = 1e6, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, box = {};
  const h = new Host({ id: names[0], now: () => t, rnd, publish() {}, send: (id, m) => (box[id] ||= []).push(structuredClone(m)) });
  Object.assign(h.S.opt, opt);
  const r = { h, box, S: h.S, at: () => t,
    hi: (id, n = id, l = [1, 1, 1, 1]) => h.msg({ t: "hi", id, n, l }),
    run(ms, away = []) { for (const end = t + ms; t < end;) { t += 250; if (t % 3000 < 250) for (const p of [...h.S.pl]) if (!away.includes(p.id)) h.msg({ t: "hi", id: p.id, n: p.a, l: [1, 1, 1, 1] }); h.tick(); } },
    last: (id, type) => (box[id] || []).filter(m => m.t === type).at(-1),
    k: 0, guess(id, x) { h.msg({ t: "g", id, turn: h.S.turn, k: ++r.k, x }); return r.last(id, "r"); },
    others: () => h.S.pl.map(p => p.id).filter(id => id !== h.S.who) };
  names.forEach(n => r.hi(n));
  return r;
}

test("acceptă diacritice lipsă, articole și plural", () => {
  const w = s => Object.values(WORDS).flat().find(w => w.a[0] === s)?.a;
  for (const [word, g] of [["pisică", "PISICA"], ["pisică", "o pisica"], ["pisică", "pisici"], ["pisică", "motan"], ["câine", "cainele"], ["câine", "câini"], ["avion", "avionul"],
    ["leu", "leul"], ["oglindă", "o oglinda"], ["oglindă", "oglinda "], ["țânțar", null], ["cafea", "cafeaua"], ["microbuz", "maxi taxi"], ["pantof", "pantofi"], ["floare", "floarea"], ["ou", "oua"], ["aniversare", "zi de nastere"]])
    if (g) assert.equal(judge(g, w(word)), "ok", word + " / " + g);
});
test("nu acceptă alt cuvânt, dar spune când e aproape", () => {
  assert.equal(judge("varza", ["barză"]), "near");
  assert.equal(judge("masina de spalat", ["mașină"]), "no");
  assert.equal(judge("cal", ["cal"]), "ok");
  assert.equal(judge("cap", ["cal"]), "no");
  assert.equal(judge("eleftan", ["elefant"]), "near");
  assert.equal(judge("   ", ["cal"]), "no");
  assert.equal(judge("!!!", ["cal"]), "no");
});
test("orice cuvânt are destule indicii potrivite, fără să-l dea de gol", () => {
  const core = CORE.flat(), names = [];
  for (const w of Object.values(WORDS).flat()) {
    names.push(w.a[0]);
    for (const a of w.a) assert.equal(judge(a, w.a), "ok", a);
    const [own, ...base] = deal(w, Math.random), clues = own.filter(x => w.c.includes(x));
    assert.ok(own.length >= 8 && own.length <= 10, w.a[0]); assert.equal(new Set([...own, ...core]).size, own.length + core.length, w.a[0] + ": repetate");
    assert.ok(clues.length >= 6, w.a[0] + ": doar " + clues.length + " indicii");
    assert.ok(base.flat().length >= core.length - 1, w.a[0]);
    for (const x of own) assert.ok(!w.a.some(a => clash(x, a)), x + " / " + w.a[0]);
    for (const x of base.flat()) assert.ok(!w.a.some(a => norm(a) === norm(x)));
    for (const x of w.c) assert.match(x, /^[a-zA-ZăâîșțĂÂÎȘȚ]+$/, w.a[0] + ": " + x);
  }
  assert.equal(new Set(names).size, names.length);
});
test("meci întreg: toți vorbesc o dată pe rundă, punctele se adună corect", () => {
  const r = room(["a", "b", "c", "d"], { rounds: 2, time: 60 }), told = [];
  r.h.start();
  let turns = 0, sum = {};
  while (r.S.ph !== "final") {
    assert.equal(r.S.ph, "pick");
    const who = r.S.who; told.push(who);
    const o = r.last(who, "opts"); assert.equal(o.o.length, 3); assert.equal(o.turn, r.S.turn);
    r.h.msg({ t: "pick", id: who, turn: r.S.turn, i: turns % 3 });
    assert.equal(r.S.ph, "play");
    const w = r.last(who, "word").w; assert.equal(w, o.o[turns % 3].w);
    assert.ok(!JSON.stringify(r.S).includes('"' + w + '"'), "cuvântul nu are voie în starea publică");
    r.run(5000);
    const g = r.others();
    assert.equal(r.guess(g[0], "zzzz").res, "no");
    assert.equal(r.guess(who, w).res, "late", "cine vorbește nu poate ghici");
    const a = r.guess(g[0], w); assert.equal(a.res, "ok"); assert.equal(a.pos, 1);
    assert.equal(r.guess(g[0], w).res, "late", "nu ia puncte de două ori");
    r.run(20000);
    const b = r.guess(g[1], w); assert.ok(b.p < a.p, "cine ghicește mai târziu ia mai puțin");
    if (turns % 2) { r.guess(g[2], w); assert.equal(r.S.why, "toti"); } else { r.run(60000 - 25000 + 250); assert.equal(r.S.why, "timp"); }
    assert.equal(r.S.ph, "reveal"); assert.equal(r.S.word, w);
    for (const [id, p] of Object.entries(r.S.gain)) sum[id] = (sum[id] || 0) + p;
    assert.ok(r.S.gain[who] > 0 && r.S.gain[who] <= 200);
    turns++; r.h.next();
  }
  assert.equal(turns, 8);
  assert.deepEqual([...told.slice(0, 4)].sort(), ["a", "b", "c", "d"]);
  assert.deepEqual([...told.slice(4)].sort(), ["a", "b", "c", "d"]);
  assert.notEqual(told[3], told[4]);
  for (const p of r.S.pl) assert.equal(p.s, sum[p.id] || 0);
  assert.ok(r.S.best.fast && r.S.best.told);
});
test("un răspuns retrimis nu se punctează de două ori", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const g = r.others()[0], m = { t: "g", id: g, turn: r.S.turn, k: 5, x: r.last(r.S.who, "word").w };
  r.h.msg(m); const s = r.h.p(g).s; r.h.msg(m); r.h.msg(m);
  assert.equal(r.h.p(g).s, s); assert.equal(r.last(g, "r").res, "ok");
});
test("literele: numărul de la început, apoi apar pe rând, niciodată mai mult de jumătate", () => {
  const r = room(["a", "b"], { time: 60 }); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const w = r.last(r.S.who, "word").w;
  const shown = () => [...r.S.hint].filter((c, i) => { assert.ok(c === "_" || c === w[i]); return c !== "_" && !/[\s-]/.test(c); }).length;
  assert.equal(r.S.hint.length, w.length); assert.equal(shown(), 0);
  r.run(26000); assert.equal(shown(), 1); assert.equal(r.S.hint[0], w[0]);
  r.run(14000); assert.ok(shown() >= 1); r.run(13000); assert.ok(shown() <= Math.min(3, w.length / 2));
});
test("cine pleacă e sărit, cine revine își păstrează punctele", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const [g, h2] = r.others(); r.guess(g, r.last(r.S.who, "word").w);
  const gone = g === "a" ? h2 : g, s = r.h.p(gone).s;
  r.run(13000, [gone]); assert.equal(r.h.p(gone).on, 0);
  r.h.msg({ t: "hi", id: "nou", n: gone, l: [2, 2, 2, 2] });
  assert.equal(r.S.pl.length, 3); assert.equal(r.h.p("nou").s, s); assert.equal(r.h.p("nou").on, 1);
});
test("dacă pleacă singurul care mai avea de ghicit, tura se închide", () => {
  const r = room(["a", "b", "c", "d"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const w = r.last(r.S.who, "word").w, g = r.others(), slow = g.find(x => x !== "a");
  g.filter(x => x !== slow).forEach(x => r.guess(x, w));
  assert.equal(r.S.ph, "play"); r.run(13000, [slow]); assert.equal(r.S.why, "toti");
});
test("dacă nu alege la timp, alege jocul; dacă a dispărut, trece la următorul", () => {
  const r = room(["a", "b", "c"]); r.h.start(); const who = r.S.who;
  r.run(17500); assert.equal(r.S.ph, "play"); assert.equal(r.S.who, who);
  r.run(95000); assert.equal(r.S.ph, "reveal");
  const next = r.S.ord[0]; if (next !== "a") { r.run(13000, [next]); r.run(20000, [next]); assert.notEqual(r.S.who, next); }
});
test("intri și la mijlocul jocului; maximum 16", () => {
  const r = room(["a", "b"]); r.h.start(); r.hi("c"); assert.ok(r.S.ord.includes("c"));
  for (let i = 0; i < 20; i++) r.hi("x" + i); assert.equal(r.S.pl.length, 16); assert.equal(r.last("x19", "no").why, "plin");
});
test("nume identice primesc număr, culorile nu se repetă cât sunt destule", () => {
  const r = room(["a"]); r.hi("b", "Ana"); r.hi("c", "ana"); r.hi("d", "Ană");
  assert.deepEqual(r.S.pl.map(p => p.n), ["a", "Ana", "ana 2", "Ană 3"]);
  for (let i = 0; i < 6; i++) r.hi("y" + i); assert.equal(new Set(r.S.pl.map(p => p.l[1])).size, 10);
});
test("alt jucător poate prelua jocul; tura întreruptă se reia, fără puncte pierdute sau duble", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const who = r.S.who; r.guess(r.others()[0], r.last(who, "word").w);
  const h = Host.takeover(r.S, { id: "b", now: r.at, publish() {}, send() {} });
  assert.equal(h.S.host, "b"); assert.equal(h.S.ph, "pick"); assert.equal(h.S.who, who);
  assert.ok(h.S.pl.every(p => p.s === 0)); h.flush(); assert.ok(newer(h.S, r.S)); assert.ok(!newer(r.S, h.S));
});
test("după ce gazda iese, noua gazdă nu o mai așteaptă", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "bye", id: "a" });
  const h = Host.takeover(r.S, { id: "b", now: r.at, publish() {}, send() {} }); h.tick();
  assert.equal(h.p("a").on, 0); assert.equal(h.p("c").on, 1);
});
test("cuvintele apăsate ajung la toți, dar numai cele primite", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const { S } = r, id = S.who, turn = S.turn, [w1, w2, w3] = r.last(id, "word").hand[0], before = r.last(id, "word").hand[0].length, secret = r.last(id, "word").w;
  const say = (x, n, from = id) => r.h.msg({ t: "say", id: from, turn, n, x });
  say([w1, w2], 1); assert.deepEqual(S.talk, [w1, w2]);
  say([w1, secret, "hacker", w2, ".", w3, null, {}], 2); assert.deepEqual(S.talk, [w1, w2, ".", w3]);
  say([w1], 1); assert.equal(S.talk.length, 4, "un mesaj vechi întârziat nu șterge nimic");
  say([], 9, r.others()[0]); assert.equal(S.talk.length, 4, "doar cine vorbește poate scrie aici");
  say("abc", 3); assert.equal(S.talk.length, 4);
  r.h.msg({ t: "more", id, turn }); r.h.msg({ t: "more", id, turn }); const own = r.last(id, "word").hand[0]; assert.equal(own.length, before + 8, "o singură dată pe tură"); assert.equal(new Set(own).size, own.length);
  say([w1, w2, ".", w3, own.at(-1)], 4); assert.equal(S.talk.length, 5);
  assert.ok(r.others().every(g => !r.last(g, "word")), "ceilalți nu primesc nici secretul, nici indiciile"); assert.ok(!JSON.stringify(S).includes("hand"));
  say(Array(500).fill("om"), 5); assert.ok(S.talk.length <= 70);
  say([w1, w2, "."], 6); for (const g of r.others()) r.guess(g, secret);
  assert.equal(S.best.told.x, w1 + " " + w2); r.h.next(); assert.deepEqual(S.talk, []); assert.equal(S.tn, 0);
  assert.deepEqual(phrases(["om", "nu", ".", "da"]), [["om", "nu"], ["da"]]);
});
test("telefonul gazdei adormit pune jocul pe pauză", () => {
  const r = room(["a", "b"], { time: 60 }); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  r.run(10000); const left = r.S.end - r.at(); r.h.now = () => r.at() + 60000; r.h.tick();
  assert.equal(r.S.ph, "play"); assert.ok(Math.abs(r.S.end - r.at() - 60000 - left) < 500); assert.equal(r.h.p("b").on, 1);
});
test("mesaje stricate nu dărâmă jocul", () => {
  const r = room(["a", "b"]);
  for (const m of [null, 5, "x", {}, { t: "hi" }, { t: "hi", id: "z", n: {}, l: "abc" }, { t: "g", id: "b" }, { t: "pick", id: "b", i: 99 }, { t: "hi", id: "q", n: "x".repeat(500), l: [1e9, -5, "a", null] }]) r.h.msg(m);
  r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 99 }); assert.equal(r.S.ph, "play");
  assert.ok(r.S.pl.every(p => p.n.length <= 14)); assert.equal(fresh("a").ph, "lobby");
});
test("cel care explică poate marca un răspuns ca apropiat", () => {
  const r = room(["a", "b", "c"]); r.h.start(); r.h.msg({ t: "pick", id: r.S.who, turn: r.S.turn, i: 0 });
  const g = r.others()[0]; r.guess(g, "habar"); const n = r.S.feed[0].n;
  r.h.msg({ t: "hot", id: g, turn: r.S.turn, n }); assert.ok(!r.S.feed[0].h, "doar cine explică");
  r.h.msg({ t: "hot", id: r.S.who, turn: r.S.turn, n }); assert.equal(r.S.feed[0].h, 1);
  r.h.msg({ t: "hot", id: r.S.who, turn: r.S.turn, n }); assert.equal(r.S.feed[0].h, 0);
  r.h.msg({ t: "hot", id: r.S.who, turn: r.S.turn, n: 999 });
});
