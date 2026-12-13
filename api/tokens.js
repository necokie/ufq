// Vercel serverless function: matnning haqiqiy token sonini OpenAI tokenizerlari bilan hisoblaydi.
// o200k_base = GPT-4o, cl100k_base = GPT-4. Hech qanday kalit kerak emas, hisob server ichida bajariladi.
const { Tiktoken } = require("js-tiktoken/lite");
const load = (m) => m.default || m;
let enc = null;
function encoders() {
  if (!enc) enc = {
    o200k: new Tiktoken(load(require("js-tiktoken/ranks/o200k_base"))),
    cl100k: new Tiktoken(load(require("js-tiktoken/ranks/cl100k_base"))),
  };
  return enc;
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

  const { o200k, cl100k } = encoders();
  const ids = o200k.encode(text);
  return res.status(200).json({
    ok: true,
    o200k: ids.length,
    cl100k: cl100k.encode(text).length,
    pieces: ids.slice(0, 400).map((t) => o200k.decode([t])),
  });
};
