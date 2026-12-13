/* ufq.si: tarjimalar. "uzn" (yangi alifbo) avtomatik ravishda "uz" dan o'giriladi. */
window.UFQ_I18N=(function(){
const T={
uz:{
 title:"ufq.si — o‘zbek tili uchun sun’iy intellekt",
 desc:"ufq.si o‘zbekcha matnni kamroq token bilan tushunadigan, arzon va tez sun’iy intellekt modeli hamda AI agent quradi. Yangi lotin alifbosiga ustuvorlik.",
 home:"ufq.si bosh sahifa",langLabel:"Til",
 nav1:"Tokenizer",nav2:"Nega ufq",nav3:"Yo‘l xaritasi",navCta:"Erta kirish",
 h1:"O‘zbek tili uchun tejamkor sun’iy intellekt",
 sub:"ufq.si o‘zbekcha matnni kamroq token bilan tushunadigan model va vazifalarni o‘zi bajaradigan AI agent quradi. Arzonroq, tezroq, yangi lotin alifbosida.",
 cta1:"Tokenizerni sinab ko‘ring",cta2:"Qanday ishlaydi",
 b2t:"Agent vazifasi",b2s:"bajarilmoqda",b2p:"Hisobotni o‘qib, uchta asosiy xulosani jadvalga yozish",
 b1t:"Hujjat tahlili",b1s:"12 sahifa",b1p:"Shartnoma, 2026-yil, o‘zbek tilida",
 liveAria:"Jonli tokenizatsiya namoyishi",live:"ufq tokenizer ishlayapti",generic:"Umumiy tokenizer",
 demoH:"Bir so‘z, bir necha bo‘lak emas",
 demoP:"Umumiy tokenizerlar o‘zbekcha so‘zlarni mayda, ma’nosiz bo‘laklarga ajratadi. ufq so‘zni o‘zak va qo‘shimchalarga bo‘ladi: “kitoblarimizdan” = kitob + lar + imiz + dan.",
 txtL:"O‘zbekcha matn yozing",less:"kamroq token",chipsAria:"ufq bo‘laklari",
 note:"Namoyish: raqamlar oddiy qoidalar bilan hisoblangan taxmin, haqiqiy model o‘lchovi emas.",
 whyH:"Har bir ortiqcha token pul, vaqt va kontekst",
 whyP:"O‘zbek tili bugungi modellarda ingliz tilidan ko‘ra ko‘proq to‘laydi. ufq buni uch yo‘nalishda tuzatadi.",
 p1h:"O‘zbekchaga moslangan tokenizatsiya",p1p:"Agglyutinativ tuzilishni hisobga oladigan lug‘at: o‘zak va qo‘shimchalar alohida, o‘ va g‘ bitta harf sifatida.",
 p2h:"Hamyonbop va tez model",p2p:"Kamroq token arzonroq so‘rov va tezroq javob degani. Maqsad: dasturchilar va bizneslar uchun ochiq, arzon API.",
 p3h:"Ishni bajaradigan AI agent",p3p:"Faqat chat emas: hujjat, jadval va xizmatlar bilan ishlab, jarayonlarni o‘zi avtomatlashtiradigan yordamchi.",
 roadH:"Yo‘l xaritasi",roadN:"Bosqichlar taxminiy, loyiha jamoasi tasdiqlashi kerak.",
 joinH:"Birinchilardan bo‘lib sinab ko‘ring",joinP:"Tokenizer va API ochilganda xabar beramiz. Dasturchi, biznes yoki tadqiqotchi bo‘lsangiz, ayniqsa kutamiz.",
 email:"Email",emailPh:"siz@misol.uz",who:"Siz kimsiz?",r1:"Dasturchi",r2:"Biznes",r3:"Tadqiqotchi",r4:"Boshqa",
 submit:"Ro‘yxatga yozilish",foot:"O‘zbek tili uchun sun’iy intellekt",
 sending:"Yuborilmoqda…",done:"Rahmat! Siz ro‘yxatdasiz. Tokenizer ochilganda xabar beramiz.",
 eEmail:"Email manzil noto‘g‘ri ko‘rinadi. Tekshirib, qayta yuboring.",eRate:"Juda ko‘p urinish. Bir necha daqiqadan keyin qayta urinib ko‘ring.",eDef:"Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.",
 steps:[["1-bosqich","Korpus va tokenizer","O‘zbekcha matnlar korpusi, yangi lotin alifbosiga moslangan lug‘at."],["2-bosqich","Ochiq tokenizer","Tokenizer va o‘lchov natijalarini e’lon qilish."],["3-bosqich","ufq modeli va API","Arzon, tez model va dasturchilar uchun API."],["4-bosqich","AI agent","Vositalar bilan ishlaydigan, vazifalarni bajaradigan agent."]],
 faqH:"Ko‘p beriladigan savollar",
 faq:[["ufq.si nima?","ufq.si o‘zbek tili uchun sun’iy intellekt loyihasi: o‘zbekcha matnni kamroq token bilan tushunadigan model va vazifalarni o‘zi bajaradigan AI agent."],
 ["Nega o‘zbekcha matn ko‘p token sarflaydi?","Umumiy tokenizerlar asosan ingliz tili uchun qurilgan. O‘zbek tili agglyutinativ, ya’ni so‘zga ko‘p qo‘shimcha qo‘shiladi, shuning uchun bitta so‘z ko‘plab mayda bo‘laklarga bo‘linadi. Bu narx va tezlikka ta’sir qiladi."],
 ["Qaysi alifbo qo‘llab-quvvatlanadi?","Ustuvorlik OʻRQ-1184 qonuni bilan tasdiqlangan yangi lotin alifbosiga beriladi. U 2027-yil 22-apreldan rasman kuchga kiradi. Joriy lotin yozuvidagi matnlar ham tushuniladi."],
 ["Qachon sinab ko‘rsa bo‘ladi?","Hozir korpus va tokenizer ustida ish olib borilmoqda. Kutish ro‘yxatiga yozilsangiz, birinchi ochiq versiya chiqishi bilan xabar beramiz."]],
 presetNames:["Kundalik","Biznes","Davlat xizmati"],
 alpha:"Yangi o‘zbek alifbosi (OʻRQ-1184) 2027-yil 22-apreldan rasman kuchga kiradi."
},
ru:{
 title:"ufq.si — искусственный интеллект для узбекского языка",
 desc:"ufq.si создаёт недорогую и быструю модель ИИ и AI-агента, которые понимают узбекский текст, расходуя меньше токенов. Приоритет — новый латинский алфавит.",
 home:"ufq.si, главная",langLabel:"Язык",
 nav1:"Токенизатор",nav2:"Зачем ufq",nav3:"Дорожная карта",navCta:"Ранний доступ",
 h1:"Экономный искусственный интеллект для узбекского языка",
 sub:"ufq.si создаёт модель, которая понимает узбекский текст с меньшим числом токенов, и AI-агента, который сам выполняет задачи. Дешевле, быстрее, на новом латинском алфавите.",
 cta1:"Попробовать токенизатор",cta2:"Как это работает",
 b2t:"Задача агента",b2s:"выполняется",b2p:"Прочитать отчёт и записать три главных вывода в таблицу",
 b1t:"Анализ документа",b1s:"12 страниц",b1p:"Договор, 2026 год, на узбекском языке",
 liveAria:"Живая демонстрация токенизации",live:"токенизатор ufq работает",generic:"Обычный токенизатор",
 demoH:"Одно слово, а не горсть обрывков",
 demoP:"Обычные токенизаторы режут узбекские слова на мелкие бессмысленные куски. ufq делит слово на корень и аффиксы: «kitoblarimizdan» = kitob + lar + imiz + dan.",
 txtL:"Введите текст на узбекском",less:"меньше токенов",chipsAria:"части слов ufq",
 note:"Демонстрация: цифры — оценка по простым правилам, а не измерение реальной модели.",
 whyH:"Каждый лишний токен — это деньги, время и контекст",
 whyP:"В современных моделях узбекский язык обходится дороже английского. ufq исправляет это в трёх направлениях.",
 p1h:"Токенизация под узбекский язык",p1p:"Словарь, учитывающий агглютинативную структуру: корни и аффиксы отдельно, ö и ğ — как одна буква.",
 p2h:"Доступная и быстрая модель",p2p:"Меньше токенов — дешевле запросы и быстрее ответы. Цель: открытый недорогой API для разработчиков и бизнеса.",
 p3h:"AI-агент, который делает работу",p3p:"Не только чат: помощник работает с документами, таблицами и сервисами и сам автоматизирует процессы.",
 roadH:"Дорожная карта",roadN:"Этапы предварительные, их должна утвердить команда проекта.",
 joinH:"Попробуйте одними из первых",joinP:"Сообщим, когда откроются токенизатор и API. Особенно ждём разработчиков, бизнес и исследователей.",
 email:"Email",emailPh:"vy@primer.uz",who:"Кто вы?",r1:"Разработчик",r2:"Бизнес",r3:"Исследователь",r4:"Другое",
 submit:"Записаться",foot:"Искусственный интеллект для узбекского языка",
 sending:"Отправка…",done:"Спасибо! Вы в списке. Сообщим, когда токенизатор откроется.",
 eEmail:"Адрес email выглядит неверно. Проверьте и отправьте снова.",eRate:"Слишком много попыток. Попробуйте через несколько минут.",eDef:"Не удалось отправить. Проверьте интернет и попробуйте снова.",
 steps:[["Этап 1","Корпус и токенизатор","Корпус узбекских текстов и словарь под новый латинский алфавит."],["Этап 2","Открытый токенизатор","Публикация токенизатора и результатов измерений."],["Этап 3","Модель ufq и API","Недорогая быстрая модель и API для разработчиков."],["Этап 4","AI-агент","Агент, который работает с инструментами и выполняет задачи."]],
 faqH:"Частые вопросы",
 faq:[["Что такое ufq.si?","ufq.si — проект искусственного интеллекта для узбекского языка: модель, которая понимает узбекский текст с меньшим числом токенов, и AI-агент, который сам выполняет задачи."],
 ["Почему узбекский текст расходует много токенов?","Обычные токенизаторы созданы в основном для английского. Узбекский — агглютинативный язык, к слову присоединяется много аффиксов, и одно слово распадается на множество мелких кусков. Это влияет на цену и скорость."],
 ["Какой алфавит поддерживается?","Приоритет — новый латинский алфавит, утверждённый законом ЗРУ-1184; он официально вступает в силу 22 апреля 2027 года. Тексты в текущей латинице тоже понимаются."],
 ["Когда можно попробовать?","Сейчас идёт работа над корпусом и токенизатором. Запишитесь в лист ожидания, и мы сообщим, как только выйдет первая открытая версия."]],
 presetNames:["Повседневное","Бизнес","Госуслуги"],
 alpha:"Новый узбекский алфавит (закон ЗРУ-1184) официально вступает в силу 22 апреля 2027 года."
},
en:{
 title:"ufq.si — AI built for the Uzbek language",
 desc:"ufq.si is building an affordable, fast AI model and AI agent that understand Uzbek text with fewer tokens, with priority for the new Latin alphabet.",
 home:"ufq.si home",langLabel:"Language",
 nav1:"Tokenizer",nav2:"Why ufq",nav3:"Roadmap",navCta:"Early access",
 h1:"Cost-efficient AI for the Uzbek language",
 sub:"ufq.si is building a model that reads Uzbek text with fewer tokens, and an AI agent that gets tasks done on its own. Cheaper, faster, in the new Latin alphabet.",
 cta1:"Try the tokenizer",cta2:"How it works",
 b2t:"Agent task",b2s:"in progress",b2p:"Read the report and put the three key findings in a table",
 b1t:"Document analysis",b1s:"12 pages",b1p:"Contract, 2026, in Uzbek",
 liveAria:"Live tokenization demo",live:"ufq tokenizer running",generic:"Generic tokenizer",
 demoH:"One word, not a handful of fragments",
 demoP:"Generic tokenizers chop Uzbek words into small meaningless pieces. ufq splits a word into its root and suffixes: “kitoblarimizdan” = kitob + lar + imiz + dan.",
 txtL:"Type some Uzbek text",less:"fewer tokens",chipsAria:"ufq word pieces",
 note:"Demo: the numbers are estimates from simple rules, not measurements of a real model.",
 whyH:"Every extra token costs money, time and context",
 whyP:"In today’s models Uzbek costs more than English. ufq fixes that in three ways.",
 p1h:"Tokenization built for Uzbek",p1p:"A vocabulary that respects agglutinative structure: roots and suffixes kept apart, ö and ğ treated as single letters.",
 p2h:"An affordable, fast model",p2p:"Fewer tokens mean cheaper requests and faster answers. The goal: an open, low-cost API for developers and businesses.",
 p3h:"An AI agent that does the work",p3p:"More than chat: an assistant that works with documents, spreadsheets and services and automates processes by itself.",
 roadH:"Roadmap",roadN:"Stages are provisional and still need the project team’s sign-off.",
 joinH:"Be among the first to try it",joinP:"We’ll let you know when the tokenizer and API open. Developers, businesses and researchers especially welcome.",
 email:"Email",emailPh:"you@example.com",who:"Who are you?",r1:"Developer",r2:"Business",r3:"Researcher",r4:"Other",
 submit:"Join the waitlist",foot:"AI for the Uzbek language",
 sending:"Sending…",done:"Thanks! You’re on the list. We’ll let you know when the tokenizer opens.",
 eEmail:"That email address doesn’t look right. Check it and send again.",eRate:"Too many attempts. Try again in a few minutes.",eDef:"Couldn’t send. Check your connection and try again.",
 steps:[["Stage 1","Corpus and tokenizer","An Uzbek text corpus and a vocabulary built for the new Latin alphabet."],["Stage 2","Open tokenizer","Publish the tokenizer and its measurement results."],["Stage 3","ufq model and API","An affordable, fast model and an API for developers."],["Stage 4","AI agent","An agent that works with tools and completes tasks."]],
 faqH:"Frequently asked questions",
 faq:[["What is ufq.si?","ufq.si is an AI project for the Uzbek language: a model that understands Uzbek text with fewer tokens, and an AI agent that completes tasks on its own."],
 ["Why does Uzbek text use so many tokens?","Generic tokenizers are built mainly for English. Uzbek is agglutinative: words take many suffixes, so a single word breaks into many small pieces. That affects both cost and speed."],
 ["Which alphabet is supported?","Priority goes to the new Latin alphabet approved by Law No. 1184, which officially takes effect on 22 April 2027. Text in the current Latin script is understood too."],
 ["When can I try it?","Work on the corpus and tokenizer is under way. Join the waitlist and we’ll tell you as soon as the first open version is out."]],
 presetNames:["Everyday","Business","Public services"],
 alpha:"The new Uzbek alphabet (Law No. 1184) officially takes effect on 22 April 2027."
}};
/* Joriy lotin -> yangi alifbo (OʻRQ-1184): oʻ→ö, gʻ→ğ, sh→ş, ch→ç; tutuq belgisi ʼ saqlanadi */
function toNew(s){
  return s
   .replace(/O[‘ʻ'’`]/g,"Ö").replace(/o[‘ʻ'’`]/g,"ö")
   .replace(/G[‘ʻ'’`]/g,"Ğ").replace(/g[‘ʻ'’`]/g,"ğ")
   .replace(/SH/g,"Ş").replace(/Sh/g,"Ş").replace(/sh/g,"ş")
   .replace(/CH/g,"Ç").replace(/Ch/g,"Ç").replace(/ch/g,"ç")
   .replace(/(\p{L})[’'`](?=\p{L})/gu,"$1ʼ");
}
function conv(v){return typeof v==="string"?toNew(v):Array.isArray(v)?v.map(conv):v}
T.uzn={};for(const k in T.uz)T.uzn[k]=conv(T.uz[k]);
T.uzn.emailPh="siz@misol.uz";
return{T,toNew};
})();
