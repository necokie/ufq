// Vercel serverless function: matnning haqiqiy token sonini hisoblaydi.
// o200k_base = GPT-4o, cl100k_base = GPT-4 (OpenAI ochiq tokenizerlari, js-tiktoken),
// ufq = ufq tokenizer v0.1 (64k BPE, @huggingface/tokenizers). Kalit kerak emas, hisob server ichida.
const { Tiktoken } = require("js-tiktoken/lite");
const { Tokenizer } = require("@huggingface/tokenizers");
const load = (m) => m.default || m;
let enc = null;
function encoders() {
  if (!enc) enc = {
    o200k: new Tiktoken(load(require("js-tiktoken/ranks/o200k_base"))),
    cl100k: new Tiktoken(load(require("js-tiktoken/ranks/cl100k_base"))),
    ufq: new Tokenizer(require("./_ufq/tokenizer.json"), {}),
  };
  return enc;
}

// ByteLevel belgilaridan baytlarga (GPT-2 jadvali), bo'laklarni o'qiladigan qilish uchun
const B2U = (() => {
  const bs = [];
  for (let i = 33; i <= 126; i++) bs.push(i);
  for (let i = 161; i <= 172; i++) bs.push(i);
  for (let i = 174; i <= 255; i++) bs.push(i);
  const cs = bs.slice();
  let n = 0;
  for (let b = 0; b < 256; b++) if (!bs.includes(b)) { bs.push(b); cs.push(256 + n++); }
  const m = new Map();
  bs.forEach((b, i) => m.set(String.fromCharCode(cs[i]), b));
  return m;
})();
const dec = new TextDecoder("utf-8", { fatal: true });
function ufqPieces(tokens) {
  const out = [];
  let buf = [];
  for (const t of tokens) {
    for (const ch of t) buf.push(B2U.has(ch) ? B2U.get(ch) : 63);
    try { out.push(dec.decode(new Uint8Array(buf))); buf = []; } catch (_) { /* to'liq bo'lmagan UTF-8, keyingi token bilan qo'shiladi */ }
  }
  if (buf.length) out.push(new TextDecoder().decode(new Uint8Array(buf)));
  return out;
}

const ALLOWED_HOSTS = ["ufq.si", "www.ufq.si"];
const MAX = 1200;
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 40; // daqiqasiga 40 so'rov
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  let host = "";
  try { host = new URL(req.headers.origin || "").hostname; } catch (_) {}
  if (!(ALLOWED_HOSTS.includes(host) || host.endsWith(".vercel.app") || host === "localhost")) {
    return res.status(403).json({ ok: false, error: "origin" });
  }
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ ok: false, error: "rate" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (_) { body = null; } }
  const text = body && typeof body.text === "string" ? body.text.slice(0, MAX) : "";
  if (!text.trim()) return res.status(400).json({ ok: false, error: "empty" });

  const { o200k, cl100k, ufq } = encoders();
  const ids = o200k.encode(text);
  const u = ufq.encode(text, { add_special_tokens: false });
  return res.status(200).json({
    ok: true,
    o200k: ids.length,
    cl100k: cl100k.encode(text).length,
    ufq: u.ids.length,
    pieces: ids.slice(0, 400).map((t) => o200k.decode([t])),
    ufqPieces: ufqPieces(u.tokens.slice(0, 400)),
  });
};
