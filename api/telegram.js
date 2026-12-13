// Telegram webhook: @ufqagent botiga /start bosilganda foydalanuvchiga javob beradi
// va sizga (TELEGRAM_CHAT_ID) yangi obunachi haqida xabar yuboradi.
// Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, TELEGRAM_WEBHOOK_SECRET
const TEXT = {
  uzn: "Rahmat! Siz ufq.si kutish röyxatidasiz. Tokenizer va API oçilganda şu yerda şaxsan xabar beramiz.\n\nYangiliklar: t.me/ufqsi va instagram.com/ufqsi",
  ru: "Спасибо! Вы в листе ожидания ufq.si. Когда токенизатор и API откроются, сообщим вам здесь лично.\n\nНовости: t.me/ufqsi и instagram.com/ufqsi",
  en: "Thanks! You’re on the ufq.si waitlist. We’ll message you here personally when the tokenizer and API open.\n\nNews: t.me/ufqsi and instagram.com/ufqsi",
};
const OTHER = {
  uzn: "Savollar uçun: t.me/ufqsi. Bu bot faqat ishga tuşiş haqida xabar beradi.",
  ru: "По вопросам: t.me/ufqsi. Этот бот сообщает только о запуске.",
  en: "Questions: t.me/ufqsi. This bot only sends launch news.",
};
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

async function send(token, chat_id, text, html) {
  await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id, text, disable_web_page_preview: true, ...(html ? { parse_mode: "HTML" } : {}) }),
  });
}

module.exports = async function handler(req, res) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  if (!secret || req.headers["x-telegram-bot-api-secret-token"] !== secret) return res.status(401).json({ ok: false });
  const token = process.env.TELEGRAM_BOT_TOKEN, admin = process.env.TELEGRAM_CHAT_ID;
  let u = req.body;
  if (typeof u === "string") { try { u = JSON.parse(u); } catch (_) { u = null; } }
  const m = u && u.message;
  if (!token || !m || !m.chat || m.chat.type !== "private") return res.status(200).json({ ok: true });

  const text = String(m.text || "");
  const payload = text.startsWith("/start") ? text.slice(6).trim() : null;
  let lang = (payload && payload.split("_")[1]) || "";
  if (!["uzn", "ru", "en"].includes(lang)) {
    const lc = String((m.from && m.from.language_code) || "");
    lang = lc.startsWith("ru") ? "ru" : lc.startsWith("en") ? "en" : "uzn";
  }
  try {
    if (payload !== null) {
      await send(token, m.chat.id, TEXT[lang]);
      if (admin && String(m.chat.id) !== String(admin)) {
        const f = m.from || {};
        const who = [f.first_name, f.last_name].filter(Boolean).join(" ");
        await send(token, admin,
          "<b>Botga yangi obunachi</b>\n" +
          "Ism: " + esc(who || "—") + "\n" +
          "Username: " + (f.username ? "@" + esc(f.username) : "—") + "\n" +
          "ID: " + esc(m.chat.id) + "\n" +
          "Manba: " + esc(payload || "to‘g‘ridan-to‘g‘ri") + "\n" +
          "Til: " + lang, true);
      }
    } else if (String(m.chat.id) !== String(admin)) {
      await send(token, m.chat.id, OTHER[lang]);
    }
  } catch (_) {}
  return res.status(200).json({ ok: true });
};
