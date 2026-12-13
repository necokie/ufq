// Vercel serverless function: kutish ro'yxati arizasini Telegram botga yuboradi.
// Kerakli env o'zgaruvchilar (Vercel > Settings > Environment Variables):
//   TELEGRAM_BOT_TOKEN  - BotFather bergan token
//   TELEGRAM_CHAT_ID    - xabar keladigan chat (sizning chat_id)

const ROLES = ["Dasturchi", "Biznes", "Tadqiqotchi", "Boshqa"];
const EMAIL = /^[^\s@<>]{1,64}@[^\s@<>]{1,190}\.[a-z]{2,24}$/i;
const ALLOWED_HOSTS = ["ufq.si", "www.ufq.si"];
const hits = new Map(); // IP bo'yicha oddiy cheklov (har instansiyada alohida)

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5; // 10 daqiqada 5 tadan ko'p emas
}

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }

  const origin = req.headers.origin || "";
  let host = "";
  try { host = new URL(origin).hostname; } catch (_) {}
  const okOrigin = ALLOWED_HOSTS.includes(host) || host.endsWith(".vercel.app") || host === "localhost";
  if (!okOrigin) return res.status(403).json({ ok: false, error: "origin" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ ok: false, error: "rate" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (_) { body = null; } }
  if (!body || typeof body !== "object") return res.status(400).json({ ok: false, error: "body" });

  // Honeypot: odamlar bu maydonni ko'rmaydi, botlar to'ldiradi
  if (body.website) return res.status(200).json({ ok: true });
  // Juda tez yuborilgan forma (2 soniyadan kam) - bot
  const elapsed = Number(body.t) || 0;
  if (elapsed < 2000) return res.status(200).json({ ok: true });

  const email = String(body.email || "").trim().slice(0, 254);
  const role = ROLES.includes(body.role) ? body.role : "Boshqa";
  const lang = ["uzn", "ru", "en"].includes(body.lang) ? body.lang : "uzn";
  if (!EMAIL.test(email)) return res.status(400).json({ ok: false, error: "email" });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ ok: false, error: "config" });

  const text =
    "<b>Yangi ariza: ufq.si kutish ro'yxati</b>\n" +
    "Email: " + esc(email) + "\n" +
    "Kim: " + esc(role) + "\n" +
    "Til: " + lang + "\n" +
    "Vaqt: " + new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

  try {
    const r = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "telegram" });
    return res.status(200).json({ ok: true });
  } catch (_) {
    return res.status(502).json({ ok: false, error: "telegram" });
  }
};
