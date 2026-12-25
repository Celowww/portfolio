(() => {
  'use strict';

  /* ========================================================================
     1. RU / EN DICTIONARY
     ======================================================================== */
  const TRANSLATIONS = {
    ru: {
      pageTitle: 'CELOWWWW — AI-агенты, сайты и моушн 60 FPS',
      'brand.name': 'CELOWWWW',
      'nav.about': 'О себе',
      'nav.flagship': 'Флагман',
      'nav.systems': 'Системы',
      'nav.services': 'Услуги',
      'nav.contact': 'Контакт',
      'nav.cta': 'Telegram',

      'hero.hello': 'Привет, я',
      'hero.name': 'CELOWWWW.',
      'hero.role': 'AI-АГЕНТЫ И АВТОМАТИЗАЦИЯ // САЙТЫ & МОУШН',
      'hero.manifesto':
        'Проектирую автономные AI-системы, собираю быстрые сайты под ключ и делаю динамичный моушн-монтаж 60 FPS. Работаю без воды — от идеи и архитектуры до готового продукта.',
      'hero.btnPrimary': 'Смотреть флагман',
      'hero.btnSecondary': 'Написать в Telegram',
      'hero.portraitStatus': 'ДОСТУПЕН ДЛЯ ПРОЕКТОВ',
      'hero.portraitNote': 'AI Agents · Web · Motion 60 FPS',

      'hero.tel1Badge': 'Ядро',
      'hero.tel1Title': 'AI-агенты и автоматизация',
      'hero.tel1Desc': 'Пайплайны, Telegram-боты, API-интеграции и автономные рабочие процессы.',
      'hero.tel2Badge': 'Под ключ',
      'hero.tel2Title': 'Сайты и интерфейсы',
      'hero.tel2Desc': 'Современные лендинги, портфолио и интерактивные веб-сервисы.',
      'hero.tel3Title': 'Моушн-монтаж и Reels',
      'hero.tel3Desc': 'Кодовый видео-продакшн на Remotion, HUD-графика, звук и 4K-мастера.',

      'hero.kpi1': 'Площадок в автопостинге REVARO',
      'hero.kpi2': 'FPS кодовый видео-конвейер',
      'hero.kpi3': 'Автономных модулей в работе',
      'hero.kpi4': 'Реализация под ключ',

      'about.eyebrow': 'О СЕБЕ И ПОДХОД',
      'about.title': 'Системы, которые работают вместо рутины.',
      'about.lead':
        'Я строю цифровые продукты на стыке ИИ-агентов, веба и видео-продакшна. Главная цель — собирать рабочие системы, которые снимают ручную рутину и сразу выглядят на высоком уровне.',
      'about.body':
        'Мой главный полигон — собственная медиа-экосистема REVARO, где я связал в единый конвейер поиск и апскейл контента, кодовый монтаж 60 FPS на Remotion, генерацию обложек и автоматическую публикацию через 5 API. Этот же инженерный подход я переношу в сайты, боты и автоматизации под задачи бизнеса.',
      'about.p1Title': 'Под ключ',
      'about.p1Desc':
        'Беру задачу целиком: от структуры, текстов и дизайна до кода, интеграций и проверки в браузере. Вам не нужно сводить разных подрядчиков.',
      'about.p2Title': 'Без лишней воды',
      'about.p2Desc':
        'Прямая коммуникация, прозрачный план перед стартом и честная обратная связь. Если решение можно сделать проще и сильнее — скажу сразу.',
      'about.p3Title': 'Фокус на результат',
      'about.p3Desc':
        'Никаких «сайтов ради галочки». Каждый блок, скрипт или ролик собирается под конкретную цель — заявки, охваты или экономию вашего времени.',

      'flagship.eyebrow': 'ФЛАГМАНСКИЙ ПРОЕКТ',
      'flagship.title': 'REVARO — автономная медиа-экосистема',
      'flagship.cars': '28 моделей, 44 поколения, 83 модификации, подбор по платежу и PDF-база',
      'flagship.ai': 'Интерактивный конструктор промптов, диплинки, кейсы и 3D-лаборатория',
      'flagship.subtitle':
        'У REVARO два направления. В Cars я собираю базу цен и выпускаю видео об автомобилях. В AI показываю, как разрабатывать приложения с нейросетями и создавать видео от промпта до монтажа.',
      'flagship.badge': 'LIVE ECOSYSTEM // PRODUCTION',
      'flagship.cardTitle': 'REVARO Cars — 6-слойный конвейер контента и автоматизации',
      'flagship.cardDesc':
        'Единая система, в которой ИИ-агенты, Python-скрипты и React/Remotion-студия работают как слаженный продакшн: готовят видео 4K/60 FPS, собирают обложки, обновляют прайс-базу и выкладывают релизы на 5 платформ.',
      'flagship.kpi1': 'Площадок в единой воронке',
      'flagship.kpi2': 'Автопостинг и аналитика',
      'flagship.kpi3': '4K-мастера на Remotion',
      'flagship.kpi4': 'Слоёв архитектуры',
      'flagship.showcaseTitle': 'РЕАЛЬНЫЕ РЕЛИЗЫ REVARO · 4K / 60 FPS',
      'flagship.showcaseHint': 'Наведите для превью · нажмите для просмотра со звуком',
      'flagship.s1Tag': 'МАНИФЕСТ · 60 FPS',
      'flagship.s2Tag': 'РАЗБОР · REMOTION 4K',
      'flagship.s3Tag': 'РАЗБОР · REMOTION 4K',
      'flagship.stackEyebrow': 'АРХИТЕКТУРНЫЙ СТЕК REVARO (L0–L5)',
      'flagship.stackHint': 'Нажмите на слой, чтобы изучить детали',

      'flagshipAi.badge': 'LIVE ECOSYSTEM // REVARO AI',
      'flagshipAi.title': 'REVARO AI — ИИ-инструменты, медиа-продакшн и автоматизация на практике',
      'flagshipAi.desc':
        'Второе боевое направление экосистемы: интерактивный сайт с конструктором промптов и диплинками, отдельный Remotion-конвейер с процедурным 3D и UI-анимациями 60 FPS, облачная аналитика 5 площадок каждые 15 минут и AI-ветка закрытого PWA-кабинета.',
      'flagshipAi.siteLabel': 'Сайт REVARO AI',
      'flagshipAi.d1Title': 'Промпт-конструктор и 3D-лаборатория',
      'flagshipAi.d1Desc':
        '6 интерактивных шаблонов с живыми полями, диплинками ?prompt= и Canvas-роем агентов. Чистая статика 1,3 МБ без трекеров и сторонних скриптов.',
      'flagshipAi.d2Title': 'Облачные метрики 24/7 и AI-кабинет',
      'flagshipAi.d2Desc':
        'Supabase Edge Function + pg_cron каждые 15 минут, кросс-площадочная сводка «Ролики», Web Push с гибкими правилами на iPhone и очередь ИИ-заданий.',
      'flagshipAi.d3Title': 'AI-продакшн и изолированный автопостинг',
      'flagshipAi.d3Desc':
        'Отдельный Remotion motion-kit (процедурное 3D, UI-анимации, кинетическая типографика) и полностью изолированный профиль публикации.',
      'flagshipAi.showcaseTitle': 'ГОТОВЫЕ РОЛИКИ REVARO AI · 60 FPS',
      'flagshipAi.s1Tag': 'AI-АГЕНТ · 60 FPS',
      'flagshipAi.s2Tag': 'ОБЗОР · 3D & МОУШН',
      'flagshipAi.s3Tag': 'SHOWREEL · 60 FPS',

      'layers.L0.short': 'Исходники и апскейл',
      'layers.L1.short': 'Сценарий и голос',
      'layers.L2.short': 'Моушн-студия',
      'layers.L3.short': 'Обложки и карусели',
      'layers.L4.short': 'Автопостинг 5 API',
      'layers.L5.short': 'Контроль и метрики',

      'systems.eyebrow': 'МАТРИЦА СИСТЕМ',
      'systems.title': 'Реальные рабочие модули',
      'systems.subtitle':
        'Отдельные инструменты и пайплайны, собранные в продакшн. Каждый модуль можно адаптировать под задачу клиента.',
      'systems.filterAll': 'Все модули (8)',
      'systems.filterAi': 'AI & Автоматизация',
      'systems.filterMotion': 'Моушн & Медиа',
      'systems.filterWeb': 'Сайты & Боты',

      'systems.m1Title': 'Мультиплатформенный автопостер',
      'systems.m1Desc':
        'Публикация, кросс-постинг и управление контентом через официальные API Telegram, YouTube, Instagram, TikTok и Threads.',
      'systems.m2Title': 'Remotion-студия вертикального видео',
      'systems.m2Desc':
        'Кодовый монтаж Reels и Shorts в 4K/60 FPS: сплит-скрины, HUD-типографика, саунд-дизайн с авто-дакингом и экспорт под площадки.',
      'systems.m3Title': 'Telegram-бот и прайс-конвейер',
      'systems.m3Desc':
        'Автоматическая сборка медиа-альбомов, видеопостов и обновление единой таблицы актуальных цен без ручной вёрстки.',
      'systems.m4Title': 'Генератор обложек и каруселей',
      'systems.m4Desc':
        'Программный рендер обложек 2× Retina и каруселей 1080×1350 с контролем безопасных зон, палитр и контраста типографики.',
      'systems.m5Title': 'Локальный GPU-апскейл пайплайн',
      'systems.m5Desc':
        'Нейросетевое повышение разрешения фото и видеофрагментов через Real-ESRGAN с сохранением естественной фактуры без «пластика».',
      'systems.m6Title': 'Сайты и интерактивные интерфейсы',
      'systems.m6Desc':
        'Быстрые адаптивные лендинги, портфолио и внутренние веб-базы с кастомной микро-анимацией, чистой типографикой и поддержкой RU/EN.',
      'systems.m7Title': 'Облачный трекинг и PWA-кабинет',
      'systems.m7Desc':
        'Автосбор метрик 5 площадок каждые 15 минут на Supabase Edge Functions, сжатие истории и закрытый мобильный кабинет с Web Push на iPhone.',
      'systems.m8Title': 'Конструктор промптов и Canvas-лаборатория',
      'systems.m8Desc':
        'Интерактивный сайт REVARO AI: шаблоны с живыми полями, прямыми диплинками ?prompt= и процедурной 3D-анимацией роя агентов без единой зависимости.',

      'services.eyebrow': 'ФОРМАТЫ РАБОТЫ',
      'services.title': 'Чем могу помочь',
      'services.subtitle':
        'Три понятных направления, в которых беру задачу целиком — от структуры до готового запуска.',
      'services.s1Title': 'AI-агенты и Telegram-боты',
      'services.s1Desc':
        'Автоматизация рутинных процессов, боты для заявок и контента, связки через официальные API.',
      'services.s1Item1': 'Автопостинг и обработка данных без ручной рутины',
      'services.s1Item2': 'Telegram-боты под продажи, каталог или поддержку',
      'services.s1Item3': 'Интеграция ИИ-моделей в ваш рабочий процесс',
      'services.s2Title': 'Сайты и портфолио под ключ',
      'services.s2Desc':
        'Быстрые современные сайты с чистой типографикой, интерактивом, адаптивом и поддержкой RU/EN.',
      'services.s2Item1': 'Лендинги продуктов, личные бренды и портфолио',
      'services.s2Item2': 'Кастомные анимации и аккуратный мобильный вид',
      'services.s2Item3': 'Готовый чистый код и помощь с публикацией в сеть',
      'services.s3Title': 'Моушн-монтаж и Reels 60 FPS',
      'services.s3Desc':
        'Динамичные вертикальные ролики уровня топовых медиа — для Reels, Shorts и TikTok.',
      'services.s3Item1': 'Кодовый монтаж 4K / 60 FPS, HUD-графика и титры',
      'services.s3Item2': 'Чистый звук, саунд-дизайн и апскейл исходников',
      'services.s3Item3': 'Обложки 2× Retina и адаптация под 5 площадок',
      'services.cta': 'Обсудить задачу',

      'contact.eyebrow': 'ПРЯМАЯ СВЯЗЬ',
      'contact.title': 'Соберём сильный продукт под вашу задачу.',
      'contact.subtitle':
        'AI-агенты и автоматизация, сайты под ключ или моушн-монтаж. Напишите в Telegram — обсудим задачу коротко и по делу.',
      'contact.steps': '1. Короткий бриф в Telegram · 2. План и оценка сроков · 3. Реализация под ключ с проверкой',
      'contact.cta': 'Написать в Telegram (@celowwww)',
      'contact.copy': 'Скопировать @celowwww',
      'contact.copied': 'Скопировано: @celowwww',

      'footer.tagline': 'AI-агенты и автоматизация, сайты под ключ и моушн-продакшн 60 FPS.',
      'footer.status': 'Открыт к новым проектам',
      'footer.navTitle': 'НАВИГАЦИЯ',
      'footer.linksTitle': 'ПРОЕКТЫ И СВЯЗЬ',
      'footer.revaroWeb': 'База REVARO',
      'footer.copy': '© 2026 CELOWWWW · Все права защищены',
      'footer.top': 'Наверх',

      'dock.building': 'сборка сайта',
      'dock.done': 'сайт собран',
      'dock.replay': 'Повтор сборки',
      'dock.skip': 'Сразу готово',
    },
    en: {
      pageTitle: 'CELOWWWW — AI Agents, Web & 60 FPS Motion',
      'brand.name': 'CELOWWWW',
      'nav.about': 'About',
      'nav.flagship': 'Flagship',
      'nav.systems': 'Systems',
      'nav.services': 'Services',
      'nav.contact': 'Contact',
      'nav.cta': 'Telegram',

      'hero.hello': "Hello, I'm",
      'hero.name': 'CELOWWWW.',
      'hero.role': 'AI AGENTS & AUTOMATION // WEB & MOTION',
      'hero.manifesto':
        'I build autonomous AI workflows, ship clean turnkey websites, and produce crisp 60 FPS motion edits. Straight to the point — from architecture to a finished product.',
      'hero.btnPrimary': 'Explore Flagship',
      'hero.btnSecondary': 'Message on Telegram',
      'hero.portraitStatus': 'AVAILABLE FOR PROJECTS',
      'hero.portraitNote': 'AI Agents · Web · Motion 60 FPS',

      'hero.tel1Badge': 'Core',
      'hero.tel1Title': 'AI Agents & Automation',
      'hero.tel1Desc': 'Autonomous pipelines, Telegram bots, API integrations, and agentic workflows.',
      'hero.tel2Badge': 'Turnkey',
      'hero.tel2Title': 'Websites & Interfaces',
      'hero.tel2Desc': 'Fast modern landing pages, interactive portfolios, and clean web apps.',
      'hero.tel3Title': 'Motion & Reels Editing',
      'hero.tel3Desc': 'Code-driven Remotion video production, HUD graphics, sound design, and 4K masters.',

      'hero.kpi1': 'Platforms in REVARO autopost',
      'hero.kpi2': 'FPS code-based video pipeline',
      'hero.kpi3': 'Live production modules',
      'hero.kpi4': 'Turnkey delivery',

      'about.eyebrow': 'ABOUT & APPROACH',
      'about.title': 'Systems that replace manual routine.',
      'about.lead':
        'I build digital products at the intersection of AI agents, web engineering, and motion production. My focus is shipping real systems that save time and look sharp out of the box.',
      'about.body':
        'My main proving ground is REVARO — a self-built media ecosystem connecting 4K media ingest, local GPU upscaling, 60 FPS Remotion video rendering, automated cover generation, and 5-platform API publishing. I bring this exact engineering discipline to client sites, bots, and automations.',
      'about.p1Title': 'Turnkey Delivery',
      'about.p1Desc':
        'I handle the entire cycle: structure, copy, design, code, integrations, and browser QA. No need to juggle multiple contractors.',
      'about.p2Title': 'Zero Fluff',
      'about.p2Desc':
        'Direct communication, a clear plan upfront, and honest feedback. If a feature can be simpler and stronger, I will say so immediately.',
      'about.p3Title': 'Result-Driven',
      'about.p3Desc':
        'No websites built just for show. Every section, script, or edit is engineered around a concrete goal — leads, reach, or hours saved.',

      'flagship.eyebrow': 'FLAGSHIP DEPLOYMENT',
      'flagship.title': 'REVARO — Autonomous Media Ecosystem',
      'flagship.cars': '28 models, 44 generations, 83 trims, monthly payment finder & PDF base',
      'flagship.ai': 'Interactive prompt builder, deep links, live cases & 3D lab',
      'flagship.subtitle':
        'REVARO has two branches. In Cars, I track car prices and produce automotive videos. In AI, I show how to build apps with AI and create videos from the first prompt to the final edit.',
      'flagship.badge': 'LIVE ECOSYSTEM // PRODUCTION',
      'flagship.cardTitle': 'REVARO Cars — 6-Layer Content & Automation Pipeline',
      'flagship.cardDesc':
        'A unified production system where AI agents, Python scripts, and a React/Remotion studio render 4K/60 FPS videos, build covers, sync pricing tables, and publish across 5 platforms.',
      'flagship.kpi1': 'Platforms in one funnel',
      'flagship.kpi2': 'Autopost & analytics',
      'flagship.kpi3': '4K Remotion masters',
      'flagship.kpi4': 'Architecture layers',
      'flagship.showcaseTitle': 'LIVE REVARO RELEASES · 4K / 60 FPS',
      'flagship.showcaseHint': 'Hover to preview · click to watch with sound',
      'flagship.s1Tag': 'MANIFESTO · 60 FPS',
      'flagship.s2Tag': 'REVIEW · REMOTION 4K',
      'flagship.s3Tag': 'REVIEW · REMOTION 4K',
      'flagship.stackEyebrow': 'REVARO ARCHITECTURAL STACK (L0–L5)',
      'flagship.stackHint': 'Click any layer to inspect details',

      'flagshipAi.badge': 'LIVE ECOSYSTEM // REVARO AI',
      'flagshipAi.title': 'REVARO AI — Practical AI Tools, Motion Production & Automation',
      'flagshipAi.desc':
        'The second live branch of the ecosystem: an interactive prompt builder site with deep links, a dedicated 60 FPS Remotion pipeline with procedural 3D & UI motion, 15-minute 5-platform cloud analytics, and the AI workspace of the private owner PWA.',
      'flagshipAi.siteLabel': 'REVARO AI Site',
      'flagshipAi.d1Title': 'Prompt Builder & 3D Lab',
      'flagshipAi.d1Desc':
        '6 interactive templates with live input fields, ?prompt= deep links, and a Canvas agent swarm. Pure 1.3 MB static site with zero trackers.',
      'flagshipAi.d2Title': '24/7 Cloud Metrics & AI Cabinet',
      'flagshipAi.d2Desc':
        'Supabase Edge Function + pg_cron every 15 minutes, cross-platform Releases summary, customizable iPhone Web Push rules, and AI task queue.',
      'flagshipAi.d3Title': 'AI Motion & Isolated Autoposting',
      'flagshipAi.d3Desc':
        'Dedicated Remotion motion kit (procedural 3D, UI animations, kinetic typography) with a strictly isolated publishing profile.',
      'flagshipAi.showcaseTitle': 'LIVE REVARO AI RELEASES · 60 FPS',
      'flagshipAi.s1Tag': 'AI AGENT · 60 FPS',
      'flagshipAi.s2Tag': 'REVIEW · 3D & MOTION',
      'flagshipAi.s3Tag': 'SHOWREEL · 60 FPS',

      'layers.L0.short': 'Ingest & Upscale',
      'layers.L1.short': 'Script & Voice',
      'layers.L2.short': 'Motion Studio',
      'layers.L3.short': 'Covers & Carousels',
      'layers.L4.short': '5-API Autopost',
      'layers.L5.short': 'QA & Metrics',

      'systems.eyebrow': 'THE SYSTEMS MATRIX',
      'systems.title': 'Production Modules',
      'systems.subtitle':
        'Standalone tools and pipelines running in production today. Each module can be tailored for a client workflow.',
      'systems.filterAll': 'All Modules (8)',
      'systems.filterAi': 'AI & Automation',
      'systems.filterMotion': 'Motion & Media',
      'systems.filterWeb': 'Web & Bots',

      'systems.m1Title': 'Multi-Platform Autoposter',
      'systems.m1Desc':
        'Automated publishing, cross-posting, and content sync across official Telegram, YouTube, Instagram, TikTok, and Threads APIs.',
      'systems.m2Title': 'Remotion Vertical Video Studio',
      'systems.m2Desc':
        'Code-driven 4K/60 FPS Reels & Shorts engine: split-screens, HUD typography, auto-ducked sound layers, and platform-tuned exports.',
      'systems.m3Title': 'Telegram Bot & Price Pipeline',
      'systems.m3Desc':
        'Automated media albums, video posts, and live price-table updates generated straight from structured data.',
      'systems.m4Title': 'Cover & Carousel Generator',
      'systems.m4Desc':
        'Programmatic 2× Retina covers and 1080×1350 carousels with strict safe-zone, palette, and typography contrast checks.',
      'systems.m5Title': 'Local GPU Upscale Pipeline',
      'systems.m5Desc':
        'Batch neural upscaling of photos and video clips via Real-ESRGAN while preserving natural texture without plastic artifacts.',
      'systems.m6Title': 'Turnkey Websites & UI',
      'systems.m6Desc':
        'Fast responsive landing pages, portfolios, and web databases with custom micro-animations, sharp typography, and RU/EN support.',
      'systems.m7Title': 'Cloud Metrics Engine & Owner PWA',
      'systems.m7Desc':
        'Automated 15-minute 5-platform analytics on Supabase Edge Functions, history compaction, and a private iPhone PWA dashboard with Web Push alerts.',
      'systems.m8Title': 'Prompt Studio & Canvas Lab',
      'systems.m8Desc':
        'Interactive REVARO AI web app: editable prompt templates, shareable ?prompt= deep links, and a zero-dependency procedural 3D agent swarm.',

      'services.eyebrow': 'SERVICES',
      'services.title': 'How I can help',
      'services.subtitle':
        'Three clear tracks where I own the project end-to-end — from structure to launch.',
      'services.s1Title': 'AI Agents & Telegram Bots',
      'services.s1Desc':
        'Workflow automation, lead & content bots, and official API pipelines built to run reliably.',
      'services.s1Item1': 'Autoposting and data automation without manual routine',
      'services.s1Item2': 'Telegram bots for sales, catalogs, or customer support',
      'services.s1Item3': 'Integrating AI models straight into your daily workflow',
      'services.s2Title': 'Turnkey Websites & Portfolios',
      'services.s2Desc':
        'Fast modern websites with crisp typography, custom interactivity, mobile polish, and RU/EN support.',
      'services.s2Item1': 'Product landing pages, personal brands, and portfolios',
      'services.s2Item2': 'Custom micro-animations and clean mobile responsiveness',
      'services.s2Item3': 'Clean production code and help deploying live online',
      'services.s3Title': 'Motion Editing & 60 FPS Reels',
      'services.s3Desc':
        'High-impact vertical videos built for retention — tailored for Reels, Shorts, and TikTok.',
      'services.s3Item1': 'Code-driven 4K / 60 FPS editing, HUD graphics, and titles',
      'services.s3Item2': 'Clean audio mastering, sound design, and footage upscaling',
      'services.s3Item3': '2× Retina covers adapted for 5 platforms',
      'services.cta': 'Discuss project',

      'contact.eyebrow': 'DIRECT CONNECT',
      'contact.title': "Let's build something strong for your goal.",
      'contact.subtitle':
        'AI agents & automation, turnkey websites, or motion editing. Reach out on Telegram — clear scope, fast response.',
      'contact.steps': '1. Short brief on Telegram · 2. Plan & timeline · 3. Turnkey build & QA',
      'contact.cta': 'Message on Telegram (@celowwww)',
      'contact.copy': 'Copy @celowwww',
      'contact.copied': 'Copied: @celowwww',

      'footer.tagline': 'AI agents & automation, turnkey websites, and 60 FPS motion production.',
      'footer.status': 'Open for new projects',
      'footer.navTitle': 'NAVIGATION',
      'footer.linksTitle': 'PROJECTS & LINKS',
      'footer.revaroWeb': 'REVARO Database',
      'footer.copy': '© 2026 CELOWWWW · All rights reserved',
      'footer.top': 'Back to top',

      'dock.building': 'building site',
      'dock.done': 'build complete',
      'dock.replay': 'Replay Build',
      'dock.skip': 'Instant',
    },
  };

  /* ========================================================================
     2. REVARO 6-LAYER ARCHITECTURE DATA (RU / EN)
     ======================================================================== */
  const LAYER_DATA = {
    L0: {
      kicker: 'LAYER 00 // MEDIA INGEST & UPSCALE',
      chips: ['Real-ESRGAN', 'Vulkan GPU', '4K Native'],
      ru: {
        title: 'Отбор 4K-исходников и локальный GPU-апскейл',
        desc: 'Поиск чистых нативных 4K-видео и пресс-фото без мыла и водяных знаков. Слабые кадры прогоняются через локальный GPU-апскейл (Real-ESRGAN) с обязательным визуальным контролем фактуры и мелких деталей.',
      },
      en: {
        title: '4K Asset Ingestion & Local GPU Upscaling',
        desc: 'Sourcing crisp native 4K footage and press photography without compression artifacts. Soft frames pass through a local Real-ESRGAN GPU pipeline with strict visual verification to preserve natural detail.',
      },
    },
    L1: {
      kicker: 'LAYER 01 // SCRIPTING & VOICE ENGINE',
      chips: ['ElevenLabs', 'Gemini TTS', 'Zero-Fluff Copy'],
      ru: {
        title: 'Живые сценарии и система фирменных голосов',
        desc: 'Написание текстов без ИИ-штампов и канцелярита с хуком на 0.0 секунде. Цельная озвучка через выделенные голосовые профили под формат ролика — с чистым студийным трактом без цифровых искажений.',
      },
      en: {
        title: 'Human Scripting & Multi-Voice Pipeline',
        desc: 'Punchy, cliché-free scripts engineered with a 0.0s hook. Cohesive studio-clean voiceovers generated across distinct voice profiles tailored to each video format.',
      },
    },
    L2: {
      kicker: 'LAYER 02 // REMOTION MOTION STUDIO',
      chips: ['Remotion', 'React / TypeScript', '4K 60 FPS', 'FFmpeg'],
      ru: {
        title: 'Кодовый монтаж видео 4K / 60 FPS',
        desc: 'Сборка вертикальных роликов кодом на Remotion: 3-панельные сплит-скрины, HUD-типографика, переходы, 3-слойный саунд-дизайн с авто-дакингом и экспорт 3 оптимизированных мастеров из одного 4K-рендера.',
      },
      en: {
        title: 'Code-Driven 4K / 60 FPS Video Production',
        desc: 'Programmatic vertical editing in Remotion: 3-panel split-screens, HUD overlays, dynamic transitions, auto-ducked multi-layer audio, and 3 platform-specific exports from one 4K master.',
      },
    },
    L3: {
      kicker: 'LAYER 03 // VISUAL DESIGN PIPELINE',
      chips: ['Python', 'HTML/CSS Render', '2× Retina', '1080×1350'],
      ru: {
        title: 'Автогенерация обложек, каруселей и таблиц',
        desc: 'Программная сборка обложек 2× Retina с контролем безопасных зон сетки, каруселей 1080×1350 с индивидуальными палитрами под тему и автообновляемой графической таблицы прайсов.',
      },
      en: {
        title: 'Automated Covers, Carousels & Tables',
        desc: 'Programmatic 2× Retina covers respecting grid safe zones, 1080×1350 carousels with unique palettes per topic, and auto-rendered pricing tables from structured CSV data.',
      },
    },
    L4: {
      kicker: 'LAYER 04 // 5-API AUTOPOSTING',
      chips: ['Telegram API', 'YouTube Data v3', 'Instagram', 'TikTok', 'Threads'],
      ru: {
        title: 'Единый конвейер публикаций на 5 площадок',
        desc: 'Автоматическая публикация, кросс-постинг и редактирование релизов через официальные API Telegram, YouTube Shorts, Instagram, TikTok и Threads с учётом форматов и правил каждой площадки.',
      },
      en: {
        title: 'Unified 5-Platform Publishing Engine',
        desc: 'Automated publishing, cross-posting, and post updates via official Telegram, YouTube Shorts, Instagram, TikTok, and Threads APIs — tailored to each platform’s constraints.',
      },
    },
    L5: {
      kicker: 'LAYER 05 // SUPABASE CLOUD & OWNER PWA',
      chips: ['Supabase', 'Edge Functions', 'Web Push PWA', 'QA'],
      ru: {
        title: 'Облачные метрики 24/7 и единый PWA-кабинет',
        desc: 'Сбор статистики 5 площадок каждые 15 минут через Edge Function и pg_cron в Supabase с ночным сжатием истории, проверкой квот и закрытым мобильным кабинетом для Авто и AI с Web Push-уведомлениями на iPhone.',
      },
      en: {
        title: '24/7 Cloud Metrics & Unified Owner PWA',
        desc: 'Automated 15-minute stats collection across 5 platforms via Supabase Edge Functions and pg_cron, nightly history compaction, quota tracking, and a private iPhone PWA dashboard for Auto & AI with Web Push alerts.',
      },
    },
  };

  /* ========================================================================
     3. STATE & DOM HELPERS
     ======================================================================== */
  let currentLang = 'ru';
  let currentLayer = 'L0';
  let swarmInstance = null;

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = TRANSLATIONS[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderLayer(currentLayer, false);
    if (swarmInstance) {
      swarmInstance.updateDockLabels();
    }
  }

  function renderLayer(layerKey, animate = true) {
    currentLayer = layerKey;
    const data = LAYER_DATA[layerKey];
    if (!data) return;

    const panel = document.getElementById('layer-panel');
    const kicker = document.getElementById('layer-kicker');
    const title = document.getElementById('layer-title');
    const desc = document.getElementById('layer-desc');
    const chips = document.getElementById('layer-chips');

    const localized = data[currentLang];
    kicker.textContent = data.kicker;
    title.textContent = localized.title;
    desc.textContent = localized.desc;
    chips.innerHTML = data.chips.map((c) => `<span class="chip">${c}</span>`).join('');

    document.querySelectorAll('.layer-tab').forEach((tab) => {
      const active = tab.dataset.layer === layerKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (animate && panel) {
      panel.style.animation = 'none';
      // trigger reflow
      void panel.offsetWidth;
      panel.style.animation = 'fadeSlide 0.25s ease';
    }
  }

  function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.system-card');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  function initCopyTelegram() {
    const btn = document.getElementById('copy-tg-btn');
    const label = document.getElementById('copy-tg-label');
    if (!btn || !label) return;

    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const handle = btn.dataset.handle || '@celowwww';
      try {
        await navigator.clipboard.writeText(handle);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = handle;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }

      label.textContent = TRANSLATIONS[currentLang]['contact.copied'];
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        label.textContent = TRANSLATIONS[currentLang]['contact.copy'];
      }, 2200);
    });
  }

  /* ========================================================================
     4. LIVE AGENTIC BUILD ENGINE (BLUEPRINT -> CODE TYPING -> MATERIALIZE)
     ======================================================================== */
  const BUILD_SNIPPETS = {
    watermark: 'strokeText("PORTFOLIO", { color: "#C5AE8B", width: 1.5 })',
    'hero-name': 'mount(<HeroBadge script="Привет, я" name="CELOWWWW." />)',
    'hero-role': 'setRole("AI AGENTS & AUTOMATION // WEB & MOTION")',
    'hero-manifesto': 'streamCopy({ tone: "direct", focus: "turnkey" })',
    'hero-cta': 'bindActions({ primary: "#flagship", tg: "@celowwww" })',
    portrait: 'renderPortraitSlot({ id: "CELOWWWW // @CELOWWWW", accent: "#C5AE8B" })',
    'tel-1': 'registerService("01 // AI", { bots: true, agents: true })',
    'tel-2': 'registerService("02 // WEB", { responsive: true, ruEn: true })',
    'tel-3': 'registerService("03 // MOTION", { engine: "Remotion", fps: 60 })',
    'hero-kpi': 'hydrateKPI([5, "4K·60", 8, "100%"])',
    'about-story': 'compileBio({ flagship: "REVARO", stack: ["AI", "Web", "60fps"] })',
    'principle-1': 'assertPrinciple("01", "Под ключ / Turnkey")',
    'principle-2': 'assertPrinciple("02", "Без лишней воды / Zero Fluff")',
    'principle-3': 'assertPrinciple("03", "Фокус на результат / Result")',
    'flagship-main': 'deployFlagship("REVARO", { platforms: 5, layers: 6 })',
    'flagship-platforms': 'connectChannels(["TG", "YT", "IG", "TT", "Threads"])',
    'flagship-showcase': 'mountVideoShowcase(["BMW Manifesto", "M5 G90", "Li Auto L6"])',
    'flagship-kpis': 'syncMetrics({ apis: 5, fps: 60, layers: "L0..L5" })',
    'flagship-tabs': 'mountInteractiveStack(["L0","L1","L2","L3","L4","L5"])',
    'flagship-ai-main': 'deployBranch("REVARO_AI", { prompts: 6, deepLinks: true })',
    'flagship-ai-links': 'connectAIChannels(["Site", "YT", "TG", "IG"])',
    'flagship-ai-deliverables': 'mountDeliverables(["WebStudio", "CloudPWA", "Motion60"])',
    'flagship-ai-showcase': 'mountAIShowcase(["Skydive", "Opus 5.6", "Showreel"])',
    'systems-filter': 'bindMatrixFilters(["all", "ai", "motion", "web"])',
    'sys-1': 'linkModule("Autoposter", { apis: ["TG","YT","IG","TT","TH"] })',
    'sys-2': 'linkModule("RemotionStudio", { resolution: "4K", fps: 60 })',
    'sys-3': 'linkModule("TelegramBot", { mode: "albums+prices" })',
    'sys-4': 'linkModule("CoverGenerator", { dpi: "2x Retina" })',
    'sys-5': 'linkModule("GPUUpscale", { model: "Real-ESRGAN" })',
    'sys-6': 'linkModule("WebUI", { stack: "HTML/CSS/JS", i18n: true })',
    'sys-7': 'linkModule("CloudPWA", { db: "Supabase", cron: "15m", push: true })',
    'sys-8': 'linkModule("PromptStudio", { deepLinks: true, zeroDep: true })',
    'srv-1': 'exposeService("01 // AI & Bots", { delivery: "turnkey" })',
    'srv-2': 'exposeService("02 // Turnkey Web", { responsive: true })',
    'srv-3': 'exposeService("03 // Motion 60 FPS", { format: "4K" })',
    contact: 'connectTelegram("https://t.me/celowwww", { copyBtn: true })',
  };

  const BUILD_SPEED = 1.21;
  const APPROACH_MS = 360 / BUILD_SPEED;
  const CHARS_PER_MS = .068 * BUILD_SPEED;

  class AgentSwarm {
    constructor() {
      this.phaseLabelEl = document.getElementById('dock-phase-label');
      this.progressTextEl = document.getElementById('dock-progress-text');
      this.builtCountEl = document.getElementById('dock-built-count');
      this.totalCountEl = document.getElementById('dock-total-count');
      this.barFillEl = document.getElementById('dock-bar-fill');
      this.replayBtn = document.getElementById('dock-replay');
      this.skipBtn = document.getElementById('dock-skip');
      this.hideBtn = document.getElementById('dock-hide');
      this.liveDot = document.getElementById('dock-live-dot');
      this.eyeEl = document.getElementById('dock-eye');

      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.isVisible = true;
      this.targets = Array.from(document.querySelectorAll('[data-agent-target]'));
      this.builtSet = new Set();
      this.claimedSet = new Set();
      this.partial = new Map();
      this.agents = [];

      this.roster = [
        { name: 'ui-architect', color: '#60A5FA', verbs: { ru: 'собирает верстку', en: 'building layout' } },
        { name: 'ai-orchestrator', color: '#34D399', verbs: { ru: 'пишет логику', en: 'writing logic' } },
        { name: 'motion-60fps', color: '#FBBF24', verbs: { ru: 'настраивает 60 FPS', en: 'tuning 60fps' } },
        { name: 'copy-agent', color: '#A78BFA', verbs: { ru: 'загружает текст', en: 'streaming copy' } },
        { name: 'design-token', color: '#C5AE8B', verbs: { ru: 'применяет стили', en: 'injecting tokens' } },
        { name: 'revaro-bot', color: '#38BDF8', verbs: { ru: 'подключает API', en: 'wiring APIs' } },
        { name: 'qa-verifier', color: '#4ADE80', verbs: { ru: 'проверяет блок', en: 'verifying block' } },
        { name: 'grid-engine', color: '#F472B6', verbs: { ru: 'выравнивает отступы', en: 'aligning spacing' } },
        { name: 'shader-ops', color: '#FB923C', verbs: { ru: 'рендерит свет', en: 'rendering light' } },
        { name: 'i18n-sync', color: '#2DD4BF', verbs: { ru: 'синхронит RU/EN', en: 'syncing RU/EN' } },
      ];

      this.init();
    }

    init() {
      // Keep each role attached to its own work, even after scrolling or replay.
      this.assignments = new Map();
      const roles = {
        'ui-architect': ['hero-name','flagship-main','flagship-ai-main','srv-2'],
        'ai-orchestrator': ['hero-cta','flagship-tabs','flagship-ai-deliverables','sys-1','sys-8','srv-1'],
        'motion-60fps': ['tel-3','flagship-showcase','flagship-ai-showcase','sys-2','srv-3'],
        'copy-agent': ['hero-manifesto','about-story'],
        'design-token': ['watermark','sys-4'],
        'revaro-bot': ['tel-1','flagship-platforms','flagship-ai-links','sys-3','sys-7','contact'],
        'qa-verifier': ['hero-kpi','flagship-kpis','principle-3'],
        'grid-engine': ['tel-2','principle-1','systems-filter'],
        'shader-ops': ['portrait','sys-5'],
        'i18n-sync': ['hero-role','principle-2','sys-6']
      };
      this.nearby = new Set();
      this.observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.nearby.add(entry.target);
          else this.nearby.delete(entry.target);
        }
        this.schedule();
      }, {rootMargin:'-40px 0px -20px'});

      for (const spec of this.roster) {
        const boxEl = this.createBoxEl(spec);
        boxEl.setAttribute('aria-hidden', 'true');
        boxEl.append(this.createCursorEl(spec));
        const agent = {spec, boxEl, targetEl:null};
        this.agents.push(agent);
        for (const key of roles[spec.name]) this.assignments.set(key, agent);
      }
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelAnimationFrame(this.frame);
          this.frame = 0;
          for (const agent of this.agents) {
            if (agent.targetEl) this.pauseTarget(agent);
          }
        } else this.schedule();
      });
      this.bindControls();
      if (this.reducedMotion) this.completeAllImmediately();
      else this.startFreshBuild(false);
    }

    createCursorEl(spec) {
      const el = document.createElement('span');
      el.className = 'agent-cursor';
      el.style.setProperty('--agent-color', spec.color);
      el.innerHTML = `
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M2 1.5L15.5 8.5L9.2 10.2L6.8 16L2 1.5Z" fill="${spec.color}" stroke="#07080A" stroke-width="1.2" stroke-linejoin="round"/>
        </svg>
        <span class="agent-cursor-label">${spec.name}</span>
      `;
      return el;
    }

    createBoxEl(spec) {
      const el = document.createElement('span');
      el.className = 'agent-box';
      el.style.setProperty('--agent-color', spec.color);
      el.innerHTML = `
        <span class="agent-box-tag"></span>
        <span class="agent-box-scan"></span>
        <span class="agent-box-code"></span>
      `;
      return el;
    }

    bindControls() {
      this.replayBtn?.addEventListener('click', () => {
        this.startFreshBuild(true);
      });
      this.skipBtn?.addEventListener('click', () => this.completeAllImmediately());
      this.hideBtn?.addEventListener('click', () => {
        this.isVisible = !this.isVisible;
        if (this.eyeEl) this.eyeEl.textContent = this.isVisible ? '●' : '○';
        for (const agent of this.agents) agent.boxEl.hidden = !this.isVisible;
      });
    }

    resetBuild() {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.observer.disconnect();
      this.nearby.clear();
      this.nextArrival = 0;
      this.claimedSet.clear();
      this.partial.clear();
      this.builtSet.clear();
      for (const agent of this.agents) {
        agent.boxEl.remove();
        agent.targetEl = null;
      }
    }

    startFreshBuild(scrollToTop) {
      this.resetBuild();
      if (scrollToTop) window.scrollTo({top:0, behavior:'instant'});
      this.isVisible = true;
      if (this.eyeEl) this.eyeEl.textContent = '●';
      for (const el of this.targets) {
        el.classList.remove('is-built', 'is-building');
        el.classList.add('is-blueprint');
        this.observer.observe(el);
      }
      this.updateProgressUI();
    }

    completeAllImmediately() {
      this.resetBuild();
      for (const el of this.targets) {
        el.classList.remove('is-blueprint', 'is-building');
        el.classList.add('is-built');
        this.builtSet.add(el);
      }
      this.updateProgressUI();
    }

    updateDockLabels() {
      this.updateProgressUI();
      for (const agent of this.agents) {
        if (!agent.targetEl) continue;
        // Switching languages replaces the text nodes of some targets.
        if (!agent.boxEl.isConnected) agent.targetEl.append(agent.boxEl);
        this.label(agent);
      }
    }

    label({spec, boxEl}) {
      boxEl.querySelector('.agent-box-tag').textContent = spec.verbs[currentLang] || spec.verbs.ru;
    }

    updateProgressUI() {
      const total = this.targets.length || 1;
      const built = this.builtSet.size;
      let completed = built;
      for (const fraction of this.partial.values()) completed += fraction;
      const pct = built === total ? 100 : Math.min(99, Math.floor(completed / total * 100));
      const isDone = built >= total;
      const dict = TRANSLATIONS[currentLang];

      if (this.lastProgress === pct && this.lastBuilt === built && this.lastLang === currentLang) return;
      this.lastProgress = pct; this.lastBuilt = built; this.lastLang = currentLang;
      if (this.builtCountEl) this.builtCountEl.textContent = String(built);
      if (this.totalCountEl) this.totalCountEl.textContent = String(total);
      if (this.progressTextEl) this.progressTextEl.textContent = `${pct}%`;
      if (this.barFillEl) this.barFillEl.style.width = `${pct}%`;
      if (this.phaseLabelEl) {
        this.phaseLabelEl.textContent = isDone ? dict['dock.done'] : dict['dock.building'];
      }
      this.liveDot?.classList.toggle('is-paused', isDone);
    }

    schedule() {
      if (!document.hidden && !this.frame) this.frame = requestAnimationFrame(now => this.build(now));
    }

    pauseTarget(agent) {
      // Keep the last rendered frame per element. A role can work on other sections meanwhile.
      this.claimedSet.delete(agent.targetEl);
      agent.boxEl.remove();
      agent.targetEl = null;
    }

    build(now) {
      this.frame = 0;
      let changed = false;
      for (const agent of this.agents) {
        const el = agent.targetEl;
        if (!el) continue;
        if (!this.nearby.has(el)) {
          this.pauseTarget(agent);
          continue;
        }
        const elapsed = now - agent.start;
        const progress = elapsed / agent.duration;
        if (progress < 1) {
          this.partial.set(el, progress);
          changed = true;
          const chars = Math.min(agent.code.length, Math.floor(Math.max(0, elapsed - APPROACH_MS) * CHARS_PER_MS));
          if (chars !== agent.chars) {
            agent.chars = chars;
            agent.line.textContent = agent.code.slice(0, chars);
          }
          continue;
        }
        agent.boxEl.remove();
        agent.targetEl = null;
        this.partial.delete(el);
        el.classList.replace('is-building', 'is-built');
        this.claimedSet.delete(el);
        this.builtSet.add(el);
        this.nearby.delete(el);
        this.observer.unobserve(el);
        changed = true;
      }
      if (changed) this.updateProgressUI();
      // The box and pointer share the target's coordinate system, including during native scrolling.
      for (const el of this.nearby) {
        if (this.claimedSet.has(el) || this.builtSet.has(el)) continue;
        if (window.innerWidth < 720 && this.claimedSet.size >= 4) break;
        if (!this.partial.has(el) && now < this.nextArrival) continue;
        const agent = this.assignments.get(el.dataset.agentTarget) || this.agents[0];
        if (agent.targetEl) continue;
        if (!this.partial.has(el)) this.nextArrival = now + 205 / BUILD_SPEED;
        this.claimedSet.add(el);
        agent.targetEl = el;
        agent.code = BUILD_SNIPPETS[el.dataset.agentTarget] || 'compileComponent()';
        // Keep the cursor, typing and final hold on the same clock.
        agent.duration = APPROACH_MS + agent.code.length / CHARS_PER_MS + 320 / BUILD_SPEED;
        const offset = (this.partial.get(el) || 0) * agent.duration;
        agent.start = now - offset;
        this.partial.set(el, offset / agent.duration);
        agent.boxEl.style.setProperty('--elapsed', offset + 'ms');
        agent.boxEl.style.setProperty('--approach-time', APPROACH_MS + 'ms');
        agent.boxEl.style.setProperty('--build-time', agent.duration + 'ms');
        agent.chars = Math.min(agent.code.length, Math.floor(Math.max(0, offset - APPROACH_MS) * CHARS_PER_MS));
        agent.line = agent.boxEl.querySelector('.agent-box-code');
        agent.line.textContent = agent.code.slice(0, agent.chars);
        this.label(agent);
        agent.boxEl.hidden = !this.isVisible;
        el.classList.replace('is-blueprint', 'is-building');
        el.append(agent.boxEl);
      }
      if (this.claimedSet.size || this.nearby.size) this.schedule();
    }
  }

  function initVideoShowcase() {
    const items = document.querySelectorAll('.showcase-item');
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video-el');
    const modalTitle = document.getElementById('modal-video-title');
    const modalMeta = document.getElementById('modal-video-meta');
    if (!modal || !modalVideo) return;

    function openModal(item) {
      const src = item.dataset.video;
      const poster = item.dataset.poster;
      if (!src) return;
      modalTitle.textContent = item.dataset.title || '';
      modalMeta.textContent = item.dataset.meta || '';
      modalVideo.poster = poster || '';
      modalVideo.src = src;
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      modalVideo.play().catch(() => {});
    }

    function closeModal() {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    const canHoverVideo = () => {
      if (!window.matchMedia('(pointer: fine)').matches) return false;
      const conn = navigator.connection;
      if (conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')) return false;
      return true;
    };

    items.forEach((item) => {
      const preview = item.querySelector('.showcase-preview-video');

      item.addEventListener('mouseenter', () => {
        if (!preview || !canHoverVideo()) return;
        if (!preview.getAttribute('src') && preview.dataset.src) {
          preview.setAttribute('src', preview.dataset.src);
        }
        item.classList.add('is-playing');
        preview.play().catch(() => {});
      });

      item.addEventListener('mouseleave', () => {
        if (!preview) return;
        item.classList.remove('is-playing');
        preview.pause();
        preview.currentTime = 0;
      });

      item.addEventListener('click', () => {
        if (preview) {
          preview.pause();
          item.classList.remove('is-playing');
        }
        openModal(item);
      });
    });

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function initSpotlightAndScroll() {
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      const updateScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        progressBar.style.transform = `scaleX(${pct / 100})`;
      };
      window.addEventListener('scroll', updateScroll, { passive: true });
      updateScroll();
    }

    if (!window.matchMedia('(pointer: fine)').matches) return;
    const cards = document.querySelectorAll('.card, .telemetry-card, .platform-tile');
    cards.forEach((card) => {
      let raf = 0, mx = 0, my = 0;
      card.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(mx - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(my - rect.top).toFixed(1)}px`);
        });
      }, { passive: true });
    });
  }

  /* ========================================================================
     5. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    // Language switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Flagship architecture layer tabs
    document.querySelectorAll('.layer-tab').forEach((tab) => {
      tab.addEventListener('click', () => renderLayer(tab.dataset.layer, true));
    });

    initFilters();
    initCopyTelegram();
    initVideoShowcase();
    initSpotlightAndScroll();
    applyLanguage('ru');

    swarmInstance = new AgentSwarm();
  });
})();

{
  const brand = document.querySelector('.nav-brand');
  let lastTap = 0, taps = 0;
  brand.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const now = performance.now();
    taps = now - lastTap < 950 ? taps + 1 : 1;
    lastTap = now;
    if (taps === 5) {
      event.preventDefault();
      taps = 0;
      location.assign(new URL('account/', location.href));
    }
  });
}
