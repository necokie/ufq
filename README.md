# ufq.si

O‘zbek tili uchun tejamkor sun’iy intellekt loyihasining landing sahifasi. Statik sayt + Vercel serverless funksiyalar.

- `index.html` (o‘zbekcha, yangi alifbo), `ru/index.html`, `en/index.html` — tayyor sahifalar
- `assets/` — CSS, JS, tarjimalar (`i18n.js`), Onest shrifti (o‘z serverda), logo paketi
- `api/waitlist.js` — kutish ro‘yxati → Telegram bot (env: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
- `api/telegram.js` — bot webhook: /start bosilganda javob (env: `TELEGRAM_WEBHOOK_SECRET`)
- `api/tokens.js` — GPT-4o va GPT-4 tokenizerlari bilan haqiqiy token soni (`js-tiktoken`, `package.json`)
- `vercel.json` — xavfsizlik headerlari va kesh
- `robots.txt`, `sitemap.xml`, `llms.txt` — qidiruv va AI qidiruv tizimlari uchun
