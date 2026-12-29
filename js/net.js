// Legătura dintre telefoane: mesaje mici, criptate, trimise prin mai multe servere MQTT publice deodată.
// Dacă un server cade, mesajele ajung prin celălalt. Dublurile sunt ignorate.
const SERVERS = globalThis.CZA_SERVERS || ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
const enc = new TextEncoder(), dec = new TextDecoder();
const id = () => Math.random().toString(36).slice(2, 10);
const text = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
const join = parts => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
};
const packet = (type, ...parts) => {
  const body = join(parts), len = [];
  let n = body.length;
  do { len.push((n % 128) | (n > 127 ? 128 : 0)); n >>= 7; } while (n);
  return join([[type], len, body]);
};

class Link {
  constructor(url, net) { this.url = url; this.net = net; this.wait = 600; this.open(); }
  open() {
    clearTimeout(this.timer);
    this.drop();
    this.buf = new Uint8Array(0);
    this.last = Date.now();
    let ws;
    try { ws = new WebSocket(this.url, "mqtt"); } catch { return this.later(); }
    this.ws = ws;
    ws.binaryType = "arraybuffer";
    ws.onopen = () => ws.send(packet(0x10, text("MQTT"), [4, 2, 0, 45], text("cza" + id() + id())));
    ws.onmessage = e => { if (ws === this.ws) this.read(new Uint8Array(e.data)); };
    ws.onclose = ws.onerror = () => { if (ws === this.ws) { this.drop(); this.later(); } };
    this.timer = setTimeout(() => { if (!this.up) { this.drop(); this.later(); } }, 8000);
  }
  drop() {
    const was = this.up, ws = this.ws;
    this.up = false; this.ws = null;
    if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch {} }
    if (was) this.net.changed();
  }
  later() {
    clearTimeout(this.timer);
    if (this.net.closed) return;
    this.timer = setTimeout(() => this.open(), this.wait);
    this.wait = Math.min(this.wait * 2, 8000);
  }
  read(chunk) {
    this.last = Date.now();
    this.buf = this.buf.length ? join([this.buf, chunk]) : chunk;
    for (;;) {
      const b = this.buf;
      let len = 0, i = 1, shift = 0;
      for (;; i++) {
        if (i >= b.length) return;
        len += (b[i] & 127) << shift; shift += 7;
        if (!(b[i] & 128)) { i++; break; }
      }
      if (b.length < i + len) return;
      const body = b.subarray(i, i + len), type = b[0] >> 4;
      this.buf = b.subarray(i + len);
      if (type === 2) {
        if (body[1]) { this.drop(); return this.later(); }
        this.up = true; this.wait = 600; clearTimeout(this.timer);
        this.subscribe([...this.net.subs]);
        this.net.changed();
      } else if (type === 3) {
        const n = body[0] << 8 | body[1], skip = b[0] & 6 ? 2 : 0;
        this.net.receive(dec.decode(body.subarray(2, 2 + n)), body.slice(2 + n + skip));
      }
    }
  }
  write(data) { if (this.up && this.ws?.readyState === 1) this.ws.send(data); }
  subscribe(subs) { if (subs.length) this.write(packet(0x82, [0, 1], ...subs.flatMap(s => [text(this.net.base + s), [0]]))); }
}

export class Net {
  constructor({ onData, onChange }) { this.onData = onData; this.onChange = onChange; this.subs = new Set(); this.links = []; this.seen = new Set(); this.me = id(); this.n = 0; }
  async start(code, subs) {
    const hash = s => crypto.subtle.digest("SHA-256", enc.encode(s));
    const topic = new Uint8Array(await hash("ce-zice-asta camera " + code));
    this.base = "cza1/" + [...topic.slice(0, 12)].map(b => b.toString(16).padStart(2, "0")).join("") + "/";
    this.key = await crypto.subtle.importKey("raw", await hash("ce-zice-asta cheia " + code), "AES-GCM", false, ["encrypt", "decrypt"]);
    if (this.closed) return;
    subs.forEach(s => this.subs.add(s));
    this.links = SERVERS.map(url => new Link(url, this));
    this.beat = setInterval(() => this.check(), 5000);
  }
  get up() { return this.links.some(l => l.up); }
  changed() { this.onChange?.(this.up); }
  add(sub) { if (!this.subs.has(sub)) { this.subs.add(sub); this.links.forEach(l => l.subscribe([sub])); } }
  async send(sub, data) {
    if (!this.key || this.closed) return;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const body = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, this.key, enc.encode(JSON.stringify([this.me + ++this.n, data])));
    const p = packet(0x30, text(this.base + sub), iv, new Uint8Array(body));
    this.links.forEach(l => l.write(p));
  }
  async receive(topic, data) {
    if (!topic.startsWith(this.base) || data.length < 29) return;
    let msg;
    try { msg = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.subarray(0, 12) }, this.key, data.subarray(12)))); } catch { return; }
    if (this.closed || !Array.isArray(msg) || this.seen.has(msg[0]) || String(msg[0]).startsWith(this.me)) return;
    this.seen.add(msg[0]);
    if (this.seen.size > 600) this.seen = new Set([...this.seen].slice(-300));
    this.onData(topic.slice(this.base.length), msg[1]);
  }
  check() {
    const now = Date.now();
    for (const l of this.links) if (l.up) { if (now - l.last > 24000) l.open(); else l.write(new Uint8Array([0xc0, 0])); }
  }
  // Telefonul s-a trezit: legăturile vechi pot fi moarte fără să știe
  wake() { this.links.forEach(l => { l.wait = 600; l.open(); }); }
  close() { this.closed = true; clearInterval(this.beat); this.links.forEach(l => { clearTimeout(l.timer); l.drop(); }); }
}
