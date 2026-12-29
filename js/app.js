// Ecranele jocului. Fiecare telefon desenează starea S primită de la gazdă.
import { Host, STOP, newer, norm, phrases } from "./game.js";
import { Net } from "./net.js";
import { face, randomLook } from "./faces.js";
import { CORE, DECK } from "./words.js";

const $ = id => document.getElementById(id);
const store = area => ({
  get(k, d) { try { return JSON.parse(area().getItem("cza-" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { area().setItem("cza-" + k, JSON.stringify(v)); } catch {} },
  del(k) { try { area().removeItem("cza-" + k); } catch {} }
});
const disk = store(() => localStorage), tab = store(() => sessionStorage);
const pick = a => a[Math.floor(Math.random() * a.length)];
const many = (n, one, few) => n === 1 ? "1 " + one : n + (n === 0 || (n % 100 > 0 && n % 100 < 20) ? " " : " de ") + few;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const make = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null)); return e; };
const avatar = (look, cls = "av", tag = "div") => { const e = make(tag, cls); e.innerHTML = face(look); return e; };
const text = (id, s) => { if ($(id).textContent !== s) $(id).textContent = s; };
// Redesenează o listă doar când i s-au schimbat datele
const draw = (e, data, fn) => { const k = JSON.stringify(data); if (e._k !== k) { e._k = k; e.replaceChildren(...[fn()].flat().filter(Boolean)); } };
const LEVEL = { usor: "ușoare", mediu: "medii", greu: "grele", mix: "amestec" };
const NIVEL = { usor: "ușor", mediu: "mediu", greu: "greu" };
const clock = s => s > 59 ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : String(s);

const me = { id: tab.get("id") || Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(36)).join("").slice(0, 14), name: disk.get("name", ""), look: disk.get("look") || randomLook() };
tab.set("id", me.id);

let room = "", net = null, host = null, S = null, P = {}, off = -Infinity, heard = 0, born = 0, view = "home";
let lastHi = 0, lastBeat = Date.now(), upSince = 0, kn = 0, lock = null, audio = null;
const waiting = new Map();

const now = () => Date.now() + (host || off === -Infinity ? 0 : off);
const player = id => S?.pl.find(p => p.id === id);
const nameOf = id => id === me.id ? "Tu" : player(id)?.n || "Cineva";
const isHost = () => !!host;

// ---------- intrarea în cameră ----------
async function enter(code, asHost, saved) {
  closeNet();
  room = code; S = null; P = {}; off = -Infinity; heard = born = Date.now(); waiting.clear(); spun = 0;
  tab.set("room", { code, host: !!asHost, at: Date.now() });
  history.replaceState(null, "", "#" + code);
  const mine = net = new Net({ onData: (sub, m) => { if (net === mine) onData(sub, m); }, onChange: up => { upSince = up ? 0 : Date.now(); if (up) hello(); } });
  upSince = Date.now();
  text("waittitle", "Te bag în camera " + code + "…"); text("waitnote", "");
  $("waitface").innerHTML = face(me.look);
  show("wait");
  if (asHost) {
    host = new Host({ ...deps(), S: saved?.S, X: saved?.X || { used: disk.get("used", []), opts: [], word: null, start: 0 } });
    host.fresh = !saved;
  }
  awake();
  hello();
  await mine.start(code, ["s", "p/" + me.id, ...asHost ? ["h"] : []]);
}
const deps = () => {
  const mine = net;
  return {
    id: me.id,
    send: (id, m) => { if (id === me.id) onPrivate(structuredClone(m)); else mine.send("p/" + id, m); },
    publish: s => {
      if (net !== mine || host?.S !== s) return; // am ieșit sau conduce altcineva între timp
      mine.send("s", s);
      S = s; heard = Date.now();
      tab.set("host", { S: s, X: host.X });
      disk.set("used", host.X.used.slice(-400));
      render();
    }
  };
};
const newRoom = () => enter(String(Math.floor(1000 + Math.random() * 9000)), true);
function closeNet() { net?.close(); net = null; host = null; S = null; }
function home(note) {
  closeNet(); room = "";
  tab.del("room"); tab.del("host");
  history.replaceState(null, "", location.pathname + location.search);
  lock?.release?.().catch(() => {}); lock = null;
  formFor(""); show("home");
  if (note) toast(note, 5000);
}
const toHost = m => host ? host.msg(m) : net?.send("h", m);
function hello() { lastHi = Date.now(); if (net) toHost({ t: "hi", id: me.id, n: me.name, l: me.look }); }

function onData(sub, m) {
  if (!m || typeof m !== "object") return;
  if (sub === "s") onState(m);
  else if (sub === "h") host?.msg(m);
  else if (sub === "p/" + me.id) onPrivate(m);
}
function onState(N) {
  if (!Array.isArray(N.pl) || !Array.isArray(N.feed) || typeof N.host !== "string" || !N.opt) return;
  if (host) {
    if (N.host === me.id || !newer(N, host.S)) {
      // Codul abia ales e deja folosit de alții: iau altul
      if (host.fresh && N.host !== me.id && host.S.ph === "lobby" && host.S.pl.length < 2 && Date.now() - born < 8000) newRoom();
      return;
    }
    if (host.fresh && host.S.pl.length < 2 && Date.now() - born < 8000) return newRoom();
    host = null; S = null; tab.del("host"); tab.set("room", { code: room, host: false, at: Date.now() });
    toast((N.pl.find(p => p.id === N.host)?.n || "Altcineva") + " conduce jocul acum");
  }
  if (S && !newer(N, S)) return;
  if (S?.host !== N.host) off = -Infinity;
  off = Math.max(off, N.t - Date.now());
  heard = Date.now();
  S = N;
  render();
}
function onPrivate(m) {
  if (m.t === "no") return home(m.why === "plin" ? "Camera e plină: încap cel mult 16." : "Gazda te-a scos din cameră.");
  if (m.t === "boss") return takeover();
  if (m.t === "r") return onReply(m);
  if (m.t === "near") { if (S && m.turn === S.turn && view === "tell") feedAdd(m.id, "e la o literă-două distanță!", "near"); return; }
  if (m.t === "opts") P = { turn: m.turn, opts: m.o };
  if (m.t === "word") P = { turn: m.turn, word: m.w, hand: m.hand };
  if (S) render();
}
function takeover() {
  if (host || !S || !net) return;
  net.add("h");
  const old = S;
  host = Host.takeover(old, deps());
  tab.set("room", { code: room, host: true, at: Date.now() });
  hello();
  toast("Acum conduci tu jocul");
}
function leave() {
  if (host) {
    const next = host.S.pl.find(p => p.on && p.id !== me.id), boss = host;
    if (next) {
      boss.leave(boss.p(me.id)); boss.flush();
      net.send("p/" + next.id, { t: "boss" });
    }
  } else toHost({ t: "bye", id: me.id });
  const old = net;
  net = null;
  setTimeout(() => old?.close(), 700);
  home();
}

// ---------- ghicitul ----------
function sendGuess(x) {
  const m = { t: "g", id: me.id, turn: S.turn, k: Date.now() * 10 + (kn++ % 10), x };
  waiting.set(m.k, { m, at: Date.now(), tries: 1 });
  answer("„" + x + "”…");
  toHost(m);
}
function onReply(r) {
  const w = waiting.get(r.k);
  if (!w) return;
  waiting.delete(r.k);
  const x = "„" + w.m.x + "”";
  if (r.res === "ok") { sound([660, 880, 1175]); navigator.vibrate?.([40, 40, 90]); }
  if (r.res === "near") answer("Aproape! Mai uită-te la literele din " + x + ".");
  if (r.res === "no") { answer("Nu e " + x + "."); shake($("guessform")); }
}
const answer = s => text("answer", s);
const shake = e => { e.classList.remove("shake"); void e.offsetWidth; e.classList.add("shake"); };

// ---------- desenat ----------
const BG = { tell: "tomato", got: "leaf", reveal: "sea" }, HEX = { sun: "#ffcb3d", tomato: "#ff6f4e", leaf: "#35c47c", sea: "#2f4fe0" };
function paintBg(c) {
  if (document.documentElement.dataset.bg === c) return;
  document.documentElement.dataset.bg = c;
  document.querySelector("meta[name=theme-color]").content = HEX[c];
}
function show(v) {
  if (v !== view) {
    view = v;
    document.querySelectorAll("main>section").forEach(s => { s.hidden = s.id !== v; });
    scrollTo(0, 0);
    if (v === "tell") navigator.vibrate?.(60);
    if (v === "final") confetti();
    if (v === "reveal" && host && S?.why === "timp") sound([330, 247, 165], .2);
    if (v === "guess" && matchMedia("(pointer:fine)").matches) $("guessin").focus();
  }
  if (v !== "pick") paintBg(BG[v] || "sun");
  $("top").hidden = v === "home" || v === "wait";
}
let guessTurn = 0;
function render() {
  const mine = player(me.id);
  if (!mine) return;
  const v = S.ph !== "play" ? S.ph : S.who === me.id ? "tell" : S.got.some(g => g.id === me.id) ? "got" : "guess";
  if (guessTurn !== S.turn) { guessTurn = S.turn; $("guessin").value = ""; answer(""); waiting.clear(); }
  show(v);
  draws[v](mine);
  paint();
}
const online = () => S.pl.filter(p => p.on);
const draws = {
  lobby(mine) {
    text("tag", "Camera " + room); text("roomcode", room); text("addr", (location.host + location.pathname).replace(/\/(index\.html)?$/, ""));
    showQr();
    const n = online().length;
    text("count", n === 1 ? "Doar tu, deocamdată" : "Au intrat " + n);
    draw($("players"), [S.pl, S.host], () => S.pl.map(p => {
      const own = p.id === me.id, li = make("li", p.on ? "" : "off");
      const av = avatar(p.l, "av", own ? "button" : "div");
      if (own) { av.setAttribute("aria-label", "Schimbă personajul"); av.onclick = reroll; }
      li.append(av, p.n, make("small", "", [own && "tu", p.id === S.host && "gazda"].filter(Boolean).join(", ")));
      if (!known.has(p.id)) { known.add(p.id); li.classList.add("new"); }
      if (host && !own) { const x = make("button", "x", "×"); x.setAttribute("aria-label", "Scoate din cameră: " + p.n); x.onclick = () => host?.kick(p.id); li.append(x); }
      return li;
    }));
    $("opts").hidden = $("start").hidden = !isHost();
    const o = S.opt, mins = Math.max(1, Math.round(Math.max(2, n) * o.rounds * (o.time * .7 + 26) / 60));
    for (const k of ["rounds", "time", "level"]) for (const i of $("opts").elements[k]) i.checked = i.value === String(o[k]);
    $("start").disabled = n < 2;
    text("start", n < 2 ? "Mai trebuie cineva" : "Începem");
    text("lobbynote", isHost() ? (n < 2 ? "Merge de la 2 oameni, dar în 4 sau mai mulți e cel mai fain." : "Cam " + many(mins, "minut", "minute") + " de joc.")
      : `Pornește ${player(S.host)?.n || "gazda"} când sunteți toți. ${many(o.rounds, "rundă", "runde")}, ${clock(o.time)} pe tură, cuvinte ${LEVEL[o.level]}.`);
  },
  pick() {
    text("tag", `Runda ${S.r} din ${S.opt.rounds}`);
    if (spun !== S.turn) { spun = S.turn; spin(); }
    if (landed === S.turn) showPick();
  },
  tell() {
    text("tag", "✓ " + S.got.length + "/" + others());
    text("tellword", P.turn === S.turn && P.word || "…");
    if (said.turn !== S.turn || S.tn >= said.n) said = { turn: S.turn, n: S.tn, x: [...S.talk], at: 0 };
    const words = P.turn === S.turn && P.hand || [];
    draw($("hand"), [words, S.mix, S.turn], () => {
      const chip = (cls, label, fn, id) => { const b = make("button", cls, label); if (id) b.id = id; b.onclick = () => { fn(); b.classList.remove("tap"); void b.offsetWidth; b.classList.add("tap"); }; return b; };
      const rows = words.map((g, i) => g.map(w => chip("k" + i, w, () => speak([...said.x, w]))));
      if (!rows.length) return [];
      if (S.mix) rows[0].push(chip("cmd", "+ cuvinte", () => toHost({ t: "more", id: me.id, turn: S.turn }), "more"));
      rows[1].push(chip("cmd", "punct", () => speak([...said.x, STOP]), "dot"));
      return rows.flat();
    });
    myTalk();
    feed("tell");
  },
  guess() {
    const t = player(S.who);
    text("tag", "✓ " + S.got.length + "/" + others());
    draw($("who"), t?.l, () => avatar(t?.l));
    text("whoname", (t?.n || "Cineva") + " zice:");
    if (talkBox($("histalk"), S.talk, "Își caută cuvintele…")) chatter();
    draw($("hint"), [S.hint, S.turn], () => S.hint
      ? [...S.hint].map(c => make("i", /[\s-]/.test(c) ? "gap" : c === "_" ? "" : "on", c === "_" || c === " " ? "" : c))
      : document.createTextNode("Scrie repede ce crezi că e."));
    feed("guess");
  },
  got() {
    const i = S.got.findIndex(g => g.id === me.id), g = S.got[i];
    text("tag", "✓ " + S.got.length + "/" + others());
    text("gotword", P.turn === S.turn && P.word || "…");
    text("gotpts", "+" + many(g.p, "punct", "puncte"));
    text("gotnote", (i === 0 ? "Primul răspuns bun! " : "Ești pe locul " + (i + 1) + " la tura asta. ") + "Șșt, nu striga, ceilalți încă se chinuie.");
    talkBox($("gottalk"), S.talk, "Își caută cuvintele…");
    feed("got");
  },
  reveal() {
    text("tag", `Runda ${S.r} din ${S.opt.rounds}`);
    const n = S.got.length, teller = S.who === me.id ? "Ai" : nameOf(S.who) + " a";
    text("revwhy", S.why === "toti" ? "Au ghicit toți!" : S.why === "renunt" ? teller + " renunțat." : n ? "Gata timpul! " + (n === 1 ? "A ghicit o singură persoană." : "Au ghicit " + n + ".") : "Gata timpul! N-a ghicit nimeni.");
    text("revword", S.word);
    const t = phrases(S.talk).filter(p => p.length).map(p => p.join(" "));
    text("revtalk", t.length ? (S.who === me.id ? "Tu ai zis" : nameOf(S.who) + " a zis") + ": „" + t.join(". ") + "”" : "");
    table($("table"), ranked());
    $("next").hidden = !isHost();
  },
  final() {
    text("tag", "Clasament final");
    const r = ranked(), win = r.filter(p => p.rank === 1);
    text("winner", win.length > 1 ? "Egalitate: " + win.slice(0, -1).map(p => p.n).join(", ") + " și " + win.at(-1).n + "!" : win[0].id === me.id ? "Ai câștigat!" : "Câștigă " + win[0].n + "!");
    draw($("podium"), r.slice(0, 3), () => [r[1], r[0], r[2]].filter(Boolean).map(p => {
      const block = make("div", "block", String(p.s), make("small", "", p.s === 1 ? "punct" : p.s % 100 > 0 && p.s % 100 < 20 || !p.s ? "puncte" : "de puncte"));
      return make("div", "p" + (r.indexOf(p) + 1), avatar(p.l, p.rank === 1 ? "av talking" : "av"), p.n, block);
    }));
    table($("rest"), r.slice(3), true);
    const { fast, told } = S.best;
    draw($("awards"), [S.best, S.pl.map(p => p.n)], () => [
      fast && player(fast.id) && make("p", "", make("b", "", "Cel mai rapid răspuns"), `${player(fast.id).n}: „${fast.w}”, în ${many(Math.max(1, Math.round(fast.ms / 1000)), "secundă", "secunde")}`),
      told && player(told.id) && make("p", "", make("b", "", "Cea mai bună explicație"), `${player(told.id).n}: „${told.w}”, ${told.k === told.n ? "ghicit de toți" : "ghicit de " + told.k + " din " + told.n}${told.x ? ". A zis: „" + told.x + "”" : ""}`)]);
    $("again").hidden = !isHost();
    text("finalnote", isHost() ? "" : `${player(S.host)?.n || "Gazda"} poate porni încă un meci.`);
  }
};
const known = new Set();
const others = () => S.pl.filter(p => p.id !== S.who && (p.on || S.got.some(g => g.id === p.id))).length;
const ranked = () => {
  const r = [...S.pl].sort((a, b) => b.s - a.s).map(p => ({ ...p }));
  r.forEach((p, i) => { p.rank = i && r[i - 1].s === p.s ? r[i - 1].rank : i + 1; });
  return r;
};
const table = (e, r, plainRows) => draw(e, [r.map(p => [p.id, p.n, p.s, p.on, p.rank, p.l]), S.gain], () => r.map(p => make("li", [p.id === me.id && "me", !p.on && "off"].filter(Boolean).join(" "),
  make("span", "", p.rank + "."), avatar(p.l), make("span", "n", p.n), make("span", "g", !plainRows && S.gain[p.id] ? "+" + S.gain[p.id] : ""), make("span", "s", String(p.s)))));

// ---------- vorbitul pe telefon: cuvintele apăsate apar la toți ----------
let said = { turn: 0, n: 0, x: [], at: 0 };
function speak(x) {
  if (!S || S.ph !== "play" || S.who !== me.id || said.turn !== S.turn) return;
  // după 12 cuvinte începe singur altă propoziție, ca să rămână ușor de citit
  if (x.length > said.x.length && x.at(-1) !== STOP && phrases(x).at(-1).length > 12) x.splice(-1, 0, STOP);
  said.x = x.slice(-70); said.n++;
  myTalk();
  sendTalk();
}
function sendTalk() { said.at = Date.now(); toHost({ t: "say", id: me.id, turn: said.turn, n: said.n, x: said.x }); }
function myTalk() {
  talkBox($("mytalk"), said.x, "Apasă pe cuvinte. Apar la toți.");
  $("undo").disabled = !said.x.length;
  if ($("dot")) $("dot").disabled = !phrases(said.x).at(-1).length;
}
// Întoarce true când a apărut un cuvânt nou
function talkBox(e, talk, empty) {
  const key = talk.join(" ");
  if (e._k === key && e.firstChild) return false;
  const grew = talk.length > (e._n || 0) && talk.at(-1) !== STOP;
  e._k = key; e._n = talk.length;
  const all = phrases(talk), done = all.slice(0, -1).filter(p => p.length);
  let now = all.at(-1);
  if (!now.length && done.length) now = done.pop();
  if (!now.length) { e.replaceChildren(make("p", "wait", empty)); return false; }
  const size = now.join(" ").length;
  const line = make("p", "now" + (size > 44 ? " s" : size > 20 ? " m" : ""), ...now.map((w, i) => make("span", grew && i === now.length - 1 ? "new" : "", w)));
  e.replaceChildren(...done.slice(done.slice(-2).join(" ").length > 34 ? -1 : -2).map(p => make("p", "old", p.join(" ") + ".")), line);
  e.classList.toggle("full", e.scrollHeight > e.clientHeight + 1); // nu încape: se văd ultimele rânduri
  return grew;
}
let hush;
function chatter() { $("who").classList.add("talking"); clearTimeout(hush); hush = setTimeout(() => $("who").classList.remove("talking"), 750); }

// Lista de încercări e una singură și se mută pe ecranul activ
const feedEl = make("ol", "feed");
let fed = 0, feedTurn = 0;
function feed(v) {
  const slot = $(v).querySelector(".feedslot");
  if (feedEl.parentNode !== slot) slot.append(feedEl);
  if (feedTurn !== S.turn) { feedTurn = S.turn; feedEl.replaceChildren(make("li", "none", v === "tell" ? "Apasă pe un răspuns dacă e aproape." : "Încă n-a scris nimeni.")); }
  for (const f of S.feed) if (f.n > fed) {
    fed = f.n;
    if (f.p) feedAdd(f.i, (f.i === me.id ? "ai" : "a") + " ghicit! +" + f.p, "hit"); else feedAdd(f.i, f.x, "", f.n);
  }
  for (const f of S.feed) if (f.x) feedEl.querySelector(`[data-n="${+f.n}"]`)?.classList.toggle("hot", !!f.h);
}
function feedAdd(id, s, cls, n) {
  feedEl.querySelector(".none")?.remove();
  const li = make("li", cls, avatar(player(id)?.l), make("b", "", nameOf(id)), make("span", "", s));
  if (n) { li.dataset.n = n; li.onclick = () => { if (view === "tell") toHost({ t: "hot", id: me.id, turn: S.turn, n }); }; }
  feedEl.prepend(li);
  while (feedEl.children.length > 12) feedEl.lastChild.remove();
}

// ---------- cine vorbește: se învârt fețele, apoi se oprește pe cel ales ----------
let spun = 0, landed = 0;
function spin() {
  const turn = S.turn, list = online(), sp = $("spin");
  paintBg("sun");
  $("choices")._k = ""; $("choices").replaceChildren();
  text("pickname", ""); text("picknote", "");
  text("pickkick", "Cine vorbește acum?");
  sp.classList.remove("talking");
  const land = () => { landed = turn; if (S?.turn === turn && S.ph === "pick") { if (S.who === me.id) { sound([523, 784]); navigator.vibrate?.([80, 60, 80]); } showPick(); } };
  if (calm || list.length < 2 || S.dur - (S.end - now()) > 3000) return land();
  let i = Math.floor(Math.random() * list.length), wait = 70;
  (function step() {
    if (S?.turn !== turn || S.ph !== "pick") return;
    if (wait > 330) return land();
    const p = list[i++ % list.length];
    sp.innerHTML = face(p.l); text("pickname", p.n);
    setTimeout(step, wait *= 1.16);
  })();
}
function showPick() {
  const p = player(S.who), mine = S.who === me.id;
  draw($("spin"), [p?.l, S.turn], () => avatar(p?.l, "")); $("spin").classList.add("talking");
  paintBg(mine ? "tomato" : "sun");
  text("pickkick", mine ? "" : "Vorbește");
  text("pickname", mine ? "Tu vorbești!" : p?.n || "Cineva");
  if (!mine || S.end - now() > 9000) text("picknote", mine ? "Alege un cuvânt și nu-l arăta nimănui." : "Își alege cuvântul. Pregătește-te de scris.");
  const o = mine && P.turn === S.turn && P.opts || [];
  draw($("choices"), [o, S.turn], () => o.map((c, i) => {
    const b = make("button", "", c.w, make("small", "", NIVEL[c.l] + (c.m > 1 ? " ×" + String(c.m).replace(".", ",") : "")));
    b.onclick = () => { $("choices").querySelectorAll("button").forEach(x => { x.disabled = true; }); toHost({ t: "pick", id: me.id, turn: S.turn, i }); };
    return b;
  }));
}

// ---------- ceasul ----------
function paint() {
  if (!S) return;
  const timed = S.ph === "play", left = Math.max(0, S.end - now()), s = Math.ceil(left / 1000);
  $("top").classList.toggle("timed", timed);
  $("top").classList.toggle("low", timed && s <= 10);
  if (timed) { text("clock", clock(s)); $("track").firstElementChild.style.transform = `scaleX(${Math.min(1, left / S.dur)})`; }
  if (S.ph === "pick" && S.who === me.id && landed === S.turn && s < 9) text("picknote", "Alege în " + many(s, "secundă", "secunde") + ", altfel alege jocul.");
  if (S.ph === "reveal") text("revnote", online().length < 2 ? "Aștept să revină și ceilalți." : "Tura următoare în " + many(s, "secundă", "secunde") + ".");
}
function beat() {
  const t = Date.now();
  if (t - lastBeat > 5000) net?.wake();
  lastBeat = t;
  if (!net) return;
  host?.tick();
  if (t - lastHi > (player(me.id) ? 3000 : 1000)) hello();
  for (const [k, w] of waiting) if (t - w.at > 1300) {
    w.at = t;
    if (w.tries++ > 8) { waiting.delete(k); answer("Nu s-a trimis. Mai încearcă o dată."); } else toHost(w.m);
  }
  if (S?.ph === "play" && said.turn === S.turn && S.who === me.id && S.tn < said.n && t - said.at > 900) sendTalk();
  paint();
  status(t);
}
function status(t) {
  const quiet = t - heard, box = $("net");
  let s = "", take = false;
  if (!net.up && upSince && t - upSince > 3500) s = navigator.onLine === false ? "Nu ai internet. Revin singur când se întoarce." : t - upSince > 14000 ? "Netul ăsta nu lasă jocul să se conecteze. Încearcă pe date mobile sau pe alt wifi." : "Se reconectează…";
  else if (!host && S && quiet > 7000) { take = quiet > 14000; s = (player(S.host)?.n || "Gazda") + (take ? " nu mai răspunde." : " s-a pierdut pe drum. Așteptăm puțin…"); }
  box.hidden = !s;
  if (s && box.firstChild.textContent !== s) box.firstChild.textContent = s;
  box.lastElementChild.hidden = !take;
  if (view === "wait" && t - born > 7000) text("waitnote", net.up ? "Nu răspunde nimeni încă. Verifică dacă " + room + " e codul bun și dacă gazda are jocul deschis. Rămâi aici și intri singur imediat ce revine." : "Aștept legătura la internet.");
}

// ---------- mărunțișuri ----------
let toastTimer;
function toast(s, ms = 2600) { $("toast").textContent = s; $("toast").hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $("toast").hidden = true; }, ms); }
function sound(notes, gap = .09) {
  if (!audio || audio.state !== "running") return;
  notes.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * gap;
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + gap * 2.4);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + gap * 2.5);
  });
}
addEventListener("pointerdown", () => { try { audio ??= new AudioContext(); if (audio.state !== "running") audio.resume(); } catch {} if (room && !lock) awake(); });
async function awake() { try { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => { lock = null; }); } catch {} }
function confetti() {
  if (calm) return;
  const colors = ["#ff6f4e", "#2f4fe0", "#35c47c", "#ffffff", "#ff93c9", "#a283ff"];
  for (let i = 0; i < 70; i++) {
    const b = make("i", "bit");
    b.style.cssText = `left:${Math.random() * 100}vw;background:${pick(colors)};--x:${Math.random() * 160 - 80}px;animation-duration:${2.4 + Math.random() * 2.4}s;animation-delay:${Math.random() * 1.2}s`;
    b.onanimationend = () => b.remove();
    document.body.append(b);
  }
  sound([523, 659, 784, 1047], .13);
}
let qrFor = "";
async function showQr() {
  const url = location.origin + location.pathname + "#" + room;
  if (qrFor === url) return;
  qrFor = url;
  const { default: qrcode } = await import("./qrcode.mjs");
  const q = qrcode(0, "M"); q.addData(url); q.make();
  const n = q.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  $("qr").innerHTML = `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" role="img" aria-label="Cod QR pentru cameră" shape-rendering="crispEdges"><path d="${d}" fill="#211a2b"/></svg>`;
}
function reroll() {
  me.look = randomLook(); disk.set("look", me.look);
  $("mylook").innerHTML = face(me.look);
  if (net) hello();
}

// ---------- ecranul de început ----------
let linked = "";
function formFor(code) {
  linked = code;
  text("title", code ? "Camera " + code : "Ce zice ăsta?");
  text("lead", code ? "Te așteaptă ceilalți. Scrie-ți numele și intră." : "Unul leagă cuvintele, restul ghicesc de pe telefon.");
  text("make", code ? "Intră în joc" : "Fă o cameră");
  $("codebox").hidden = !!code; $("other").hidden = !code;
}
const hashCode = () => (location.hash.match(/^#(\d{4})$/) || [])[1] || "";
function named() {
  me.name = $("name").value.replace(/\s+/g, " ").trim().slice(0, 14);
  if (!norm(me.name)) { shake($("name")); $("name").focus(); toast("Scrie-ți întâi numele"); return false; }
  disk.set("name", me.name);
  return true;
}
function joinCode() {
  const code = $("code").value.replace(/\D/g, "");
  if (code.length !== 4) { shake($("codebox")); $("code").focus(); return toast("Codul are 4 cifre"); }
  if (named()) enter(code, false);
}
$("enter").onsubmit = e => {
  e.preventDefault();
  if (document.activeElement === $("code") && $("code").value) return joinCode();
  if (named()) linked ? enter(linked, false) : newRoom();
};
$("join").onclick = joinCode;
$("code").oninput = () => { $("code").value = $("code").value.replace(/\D/g, ""); };
$("mylook").onclick = reroll;
$("other").onclick = () => { history.replaceState(null, "", location.pathname + location.search); formFor(""); };
$("back").onclick = () => home();
$("rules").onclick = () => $("help").showModal();
$("help").querySelector(".main").onclick = () => $("help").close();
$("exit").onclick = () => { text("quitnote", host && S?.pl.filter(p => p.on).length > 1 ? "Jocul continuă fără tine, îl conduce altcineva. Dacă revii cu același nume, îți găsești punctele." : "Dacă revii cu același nume, îți găsești punctele."); $("quit").showModal(); };
$("stay").onclick = () => $("quit").close();
$("leave").onclick = () => { $("quit").close(); leave(); };
for (const d of document.querySelectorAll("dialog")) d.onclick = e => { if (e.target === d) d.close(); };

document.querySelectorAll(".seg").forEach(seg => {
  const { key, options } = seg.dataset;
  options.split(",").forEach(o => {
    const cut = o.indexOf(":"), value = o.slice(0, cut), input = make("input");
    Object.assign(input, { type: "radio", name: key, value });
    input.onchange = () => host?.set({ [key]: key === "level" ? value : +value });
    seg.append(make("label", "", input, make("span", "", o.slice(cut + 1))));
  });
});
$("opts").onsubmit = e => e.preventDefault();
$("start").onclick = () => host?.start();
$("next").onclick = () => host?.next();
$("again").onclick = () => host?.again();
$("undo").onclick = () => speak(said.x.slice(0, -1));
$("stop").onclick = () => toHost({ t: "stop", id: me.id, turn: S.turn });
$("share").onclick = async () => {
  const url = location.origin + location.pathname + "#" + room;
  try {
    if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ title: "Ce zice ăsta?", text: "Hai la Ce zice ăsta? Camera " + room, url });
    else { await navigator.clipboard.writeText(url); toast("Link copiat"); }
  } catch (e) { if (e.name !== "AbortError") toast(url, 8000); }
};
$("guessform").onsubmit = e => {
  e.preventDefault();
  const x = $("guessin").value.trim();
  if (!x || !S || S.ph !== "play") return;
  $("guessin").value = ""; $("guessin").focus();
  sendGuess(x);
};
$("net").querySelector("button").onclick = takeover;

// Scena de pe prima pagină: unul vorbește aiurea, ceilalți se uită
(function stage() {
  const st = $("stage"), slots = [["22%", "12px"], ["50%", "-36px"], ["78%", "14px"]], pool = [...CORE.flat(), ...DECK];
  const cast = [[0, 9, 0, 0], [1, 2, 1, 2], [3, 3, 0, 1], [2, 0, 6, 2], [4, 1, 3, 6]];
  cast.forEach((l, i) => st.append(avatar(l, "c" + i + (i ? "" : " talking"))));
  let i = 0;
  const say = () => {
    if (view !== "home" || document.hidden) return;
    const b = make("b", "", pick(pool)), [x, y] = slots[i++ % 3];
    b.style.left = x; b.style.setProperty("--y", y);
    if (!calm) b.onanimationend = () => b.remove();
    st.append(b);
  };
  say();
  if (calm) { say(); say(); } else { setTimeout(say, 900); setInterval(say, 1000); }
})();

document.addEventListener("visibilitychange", () => {
  if (document.hidden || !net) return;
  if (Date.now() - lastBeat > 5000) { lastBeat = Date.now(); net.wake(); }
  if (!lock) awake();
  hello();
});
addEventListener("online", () => net?.wake());
addEventListener("hashchange", () => { const c = hashCode(); if (c && c !== room) { if (net) leave(); formFor(c); history.replaceState(null, "", "#" + c); } });

// Un ceas separat, ca jocul să meargă și când gazda ține pagina în fundal
try {
  const w = new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),250)"], { type: "text/javascript" })));
  w.onmessage = beat;
  w.onerror = () => { setInterval(beat, 250); };
} catch { setInterval(beat, 250); }

$("name").value = me.name;
$("mylook").innerHTML = face(me.look);
const last = tab.get("room"), wanted = hashCode();
formFor(wanted);
if (last && me.name && Date.now() - last.at < 3 * 36e5 && (!wanted || wanted === last.code)) enter(last.code, last.host, last.host ? tab.get("host") : null);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
