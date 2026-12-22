(() => {
  'use strict';

  /* ========================================================================
     1. RU / EN DICTIONARY
     ======================================================================== */
  const TRANSLATIONS = {
    ru: {
      pageTitle: 'PORTFOLIO',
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
      'flagship.cars': 'База цен на автомобили в России, сравнение моделей и расчёт расходов',
      'flagship.ai': 'Разработка с ИИ, генерация видео и библиотека промптов',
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
      'systems.filterAll': 'Все модули (6)',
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
      'services.cta': 'Обсудить задачу →',

      'contact.eyebrow': 'ПРЯМАЯ СВЯЗЬ',
      'contact.title': 'Соберём сильный продукт под вашу задачу.',
      'contact.subtitle':
        'AI-агенты и автоматизация, сайты под ключ или моушн-монтаж. Напишите в Telegram — обсудим задачу коротко и по делу.',
      'contact.cta': 'Написать в Telegram (@celowwww)',
      'contact.copy': 'Скопировать @celowwww',
      'contact.copied': 'Скопировано: @celowwww',

      'footer.tagline': 'AI-агенты и автоматизация, сайты под ключ и моушн-продакшн 60 FPS.',
      'footer.status': 'Открыт к новым проектам',
      'footer.navTitle': 'НАВИГАЦИЯ',
      'footer.linksTitle': 'ПРОЕКТЫ И СВЯЗЬ',
      'footer.revaroWeb': 'База REVARO',
      'footer.copy': '© 2026 CELOWWWW · Все права защищены',
      'footer.top': 'Наверх ↑',

      'dock.building': 'сборка сайта',
      'dock.done': 'сайт собран',
      'dock.replay': 'Повтор сборки',
      'dock.skip': 'Сразу готово',
    },
    en: {
      pageTitle: 'PORTFOLIO',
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
      'flagship.cars': 'Car prices in Russia, model comparisons and ownership costs',
      'flagship.ai': 'AI development, video generation and a prompt library',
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
      'systems.filterAll': 'All Modules (6)',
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
      'services.cta': 'Discuss project →',

      'contact.eyebrow': 'DIRECT CONNECT',
      'contact.title': "Let's build something strong for your goal.",
      'contact.subtitle':
        'AI agents & automation, turnkey websites, or motion editing. Reach out on Telegram — clear scope, fast response.',
      'contact.cta': 'Message on Telegram (@celowwww)',
      'contact.copy': 'Copy @celowwww',
      'contact.copied': 'Copied: @celowwww',

      'footer.tagline': 'AI agents & automation, turnkey websites, and 60 FPS motion production.',
      'footer.status': 'Open for new projects',
      'footer.navTitle': 'NAVIGATION',
      'footer.linksTitle': 'PROJECTS & LINKS',
      'footer.revaroWeb': 'REVARO Database',
      'footer.copy': '© 2026 CELOWWWW · All rights reserved',
      'footer.top': 'Back to top ↑',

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
      kicker: 'LAYER 05 // QA & METRICS TRACKING',
      chips: ['Agent QA', 'Content Map', 'Analytics'],
      ru: {
        title: 'Самопроверка качества и трекинг метрик',
        desc: 'Перед публикацией каждый релиз проходит проверку кадров, аудио, контраста и текстов. Все выходы и метрики фиксируются в единой карте контента для роста охватов и досмотров.',
      },
      en: {
        title: 'Automated QA & Performance Tracking',
        desc: 'Every release goes through frame, audio, contrast, and copy verification before going live. All outputs and metrics sync to a unified content map to guide next iterations.',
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
    'hero-kpi': 'hydrateKPI([5, "4K·60", 6, "100%"])',
    'about-story': 'compileBio({ flagship: "REVARO", stack: ["AI", "Web", "60fps"] })',
    'principle-1': 'assertPrinciple("01", "Под ключ / Turnkey")',
    'principle-2': 'assertPrinciple("02", "Без лишней воды / Zero Fluff")',
    'principle-3': 'assertPrinciple("03", "Фокус на результат / Result")',
    'flagship-main': 'deployFlagship("REVARO", { platforms: 5, layers: 6 })',
    'flagship-platforms': 'connectChannels(["TG", "YT", "IG", "TT", "Threads"])',
    'flagship-showcase': 'mountVideoShowcase(["BMW Manifesto", "M5 G90", "Li Auto L6"])',
    'flagship-kpis': 'syncMetrics({ apis: 5, fps: 60, layers: "L0..L5" })',
    'flagship-tabs': 'mountInteractiveStack(["L0","L1","L2","L3","L4","L5"])',
    'systems-filter': 'bindMatrixFilters(["all", "ai", "motion", "web"])',
    'sys-1': 'linkModule("Autoposter", { apis: ["TG","YT","IG","TT","TH"] })',
    'sys-2': 'linkModule("RemotionStudio", { resolution: "4K", fps: 60 })',
    'sys-3': 'linkModule("TelegramBot", { mode: "albums+prices" })',
    'sys-4': 'linkModule("CoverGenerator", { dpi: "2x Retina" })',
    'sys-5': 'linkModule("GPUUpscale", { model: "Real-ESRGAN" })',
    'sys-6': 'linkModule("WebUI", { stack: "HTML/CSS/JS", i18n: true })',
    'srv-1': 'exposeService("01 // AI & Bots", { delivery: "turnkey" })',
    'srv-2': 'exposeService("02 // Turnkey Web", { responsive: true })',
    'srv-3': 'exposeService("03 // Motion 60 FPS", { format: "4K" })',
    contact: 'connectTelegram("https://t.me/celowwww", { copyBtn: true })',
  };

  class AgentSwarm {
    constructor() {
      this.overlay = document.getElementById('agent-overlay');
      this.boxesContainer = document.getElementById('agent-boxes');
      this.cursorsContainer = document.getElementById('agent-cursors');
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
      const count = window.innerWidth < 720 ? 4 : 10;

      for (let i = 0; i < count; i++) {
        const spec = this.roster[i % this.roster.length];
        const cursorEl = this.createCursorEl(spec);
        const boxEl = this.createBoxEl(spec);
        this.cursorsContainer.appendChild(cursorEl);
        this.boxesContainer.appendChild(boxEl);

        const parkX = 36 + i * 70;
        const parkY = window.innerHeight - 90;

        this.agents.push({
          spec,
          cursorEl,
          boxEl,
          x: Math.random() * window.innerWidth,
          y: Math.random() * (window.innerHeight * 0.6),
          tx: parkX,
          ty: parkY,
          parkX,
          parkY,
          targetEl: null,
          codeFull: '',
          codeTyped: 0,
          phase: 'idle',
          timer: 80 + i * 110,
          speed: 0.14 + Math.random() * 0.04,
        });
      }

      this.bindControls();

      if (this.reducedMotion) {
        this.completeAllImmediately();
      } else {
        this.startFreshBuild(false);
      }

      this.lastTime = performance.now();
      this.loop(this.lastTime);
    }

    createCursorEl(spec) {
      const el = document.createElement('div');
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
      const el = document.createElement('div');
      el.className = 'agent-box';
      el.style.setProperty('--agent-color', spec.color);
      el.innerHTML = `
        <span class="agent-box-tag"></span>
        <div class="agent-box-scan"></div>
        <div class="agent-box-code"></div>
      `;
      return el;
    }

    bindControls() {
      this.replayBtn?.addEventListener('click', () => {
        this.isVisible = true;
        this.overlay.classList.remove('is-hidden');
        if (this.eyeEl) this.eyeEl.textContent = '●';
        this.startFreshBuild(true);
      });

      this.skipBtn?.addEventListener('click', () => {
        this.completeAllImmediately();
      });

      this.hideBtn?.addEventListener('click', () => {
        this.isVisible = !this.isVisible;
        this.overlay.classList.toggle('is-hidden', !this.isVisible);
        if (this.eyeEl) this.eyeEl.textContent = this.isVisible ? '●' : '○';
      });
    }

    startFreshBuild(scrollToTop) {
      this.builtSet.clear();
      this.claimedSet.clear();

      this.targets.forEach((el) => {
        el.classList.remove('is-built', 'is-building', 'just-built');
        el.classList.add('is-blueprint');
      });

      this.agents.forEach((agent, i) => {
        agent.targetEl = null;
        agent.phase = 'idle';
        agent.timer = 60 + i * 95;
        agent.boxEl.classList.remove('is-visible');
        agent.cursorEl.style.opacity = '1';
      });

      if (scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      this.updateProgressUI();
    }

    completeAllImmediately() {
      this.targets.forEach((el) => {
        el.classList.remove('is-blueprint', 'is-building');
        el.classList.add('is-built');
        this.builtSet.add(el);
      });
      this.claimedSet.clear();
      this.agents.forEach((agent) => {
        agent.targetEl = null;
        agent.phase = 'standby';
        agent.boxEl.classList.remove('is-visible');
        agent.cursorEl.style.opacity = '0';
      });
      this.updateProgressUI();
    }

    updateDockLabels() {
      this.updateProgressUI();
      for (const agent of this.agents) {
        if (agent.phase === 'building') {
          const tag = agent.boxEl.querySelector('.agent-box-tag');
          if (tag) {
            const verb = agent.spec.verbs[currentLang] || agent.spec.verbs.ru;
            tag.textContent = `${agent.spec.name} · ${verb}`;
          }
        }
      }
    }

    updateProgressUI() {
      const total = this.targets.length || 1;
      const built = this.builtSet.size;
      const pct = Math.round((built / total) * 100);
      const isDone = built >= total;
      const dict = TRANSLATIONS[currentLang];

      if (this.builtCountEl) this.builtCountEl.textContent = String(built);
      if (this.totalCountEl) this.totalCountEl.textContent = String(total);
      if (this.progressTextEl) this.progressTextEl.textContent = `${pct}%`;
      if (this.barFillEl) this.barFillEl.style.width = `${pct}%`;
      if (this.phaseLabelEl) {
        this.phaseLabelEl.textContent = isDone ? dict['dock.done'] : dict['dock.building'];
      }
      this.liveDot?.classList.toggle('is-paused', isDone);
    }

    getUnbuiltVisibleTargets() {
      const vh = window.innerHeight;
      return this.targets.filter((el) => {
        if (this.builtSet.has(el) || this.claimedSet.has(el)) return false;
        if (el.classList.contains('is-hidden')) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 30 && rect.height > 16 && rect.bottom > 40 && rect.top < vh - 20;
      });
    }

    pickNextBlock(agent) {
      const visible = this.getUnbuiltVisibleTargets();
      if (!visible.length) {
        agent.phase = 'standby';
        agent.cursorEl.style.opacity = '0';
        agent.boxEl.classList.remove('is-visible');
        return;
      }

      // Build top-to-bottom naturally
      visible.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      const chosen = visible[0];
      this.claimedSet.add(chosen);

      const rect = chosen.getBoundingClientRect();
      agent.targetEl = chosen;
      const rawX = rect.left + Math.min(rect.width * 0.38, rect.width - 24);
      agent.tx = Math.max(12, Math.min(rawX, window.innerWidth - 130));
      agent.ty = rect.top + Math.min(rect.height * 0.42, rect.height - 20);
      agent.codeFull = BUILD_SNIPPETS[chosen.dataset.agentTarget] || 'compileComponent({ ready: true })';
      agent.codeTyped = 0;
      agent.phase = 'moving';
      agent.cursorEl.style.opacity = '1';
      agent.boxEl.classList.remove('is-visible');
    }

    loop(now) {
      const dt = Math.min(now - this.lastTime, 64);
      this.lastTime = now;

      if (this.isVisible) {
        for (const agent of this.agents) {
          if (agent.phase === 'idle' || agent.phase === 'standby') {
            agent.timer -= dt;
            if (agent.timer <= 0) {
              this.pickNextBlock(agent);
              if (agent.phase === 'standby') {
                agent.timer = 260;
              }
            }
          } else if (agent.phase === 'moving') {
            const dx = agent.tx - agent.x;
            const dy = agent.ty - agent.y;
            agent.x += dx * agent.speed * (dt / 16);
            agent.y += dy * agent.speed * (dt / 16);

            if (Math.hypot(dx, dy) < 8) {
              agent.phase = 'building';
              agent.targetEl.classList.remove('is-blueprint');
              agent.targetEl.classList.add('is-building');
              this.showBoxFor(agent);
            }
          } else if (agent.phase === 'building') {
            this.positionBox(agent);
            // Type code characters rapidly
            agent.codeTyped += dt * 0.068;
            const chars = Math.min(Math.floor(agent.codeTyped), agent.codeFull.length);
            const codeEl = agent.boxEl.querySelector('.agent-box-code');
            if (codeEl) {
              codeEl.textContent = agent.codeFull.slice(0, chars);
            }

            // Subtle jitter while "typing"
            const jitterX = Math.sin(now * 0.025 + agent.parkX) * 2.2;
            const jitterY = Math.cos(now * 0.02 + agent.parkX) * 1.6;
            agent.cursorEl.style.transform = `translate3d(${(agent.x + jitterX).toFixed(1)}px, ${(agent.y + jitterY).toFixed(1)}px, 0)`;

            if (chars >= agent.codeFull.length && agent.codeTyped >= agent.codeFull.length + 14) {
              // Finalize block materialization!
              const el = agent.targetEl;
              el.classList.remove('is-blueprint', 'is-building');
              el.classList.add('is-built', 'just-built');
              setTimeout(() => el.classList.remove('just-built'), 700);

              this.builtSet.add(el);
              this.claimedSet.delete(el);
              agent.boxEl.classList.remove('is-visible');
              agent.targetEl = null;
              agent.phase = 'idle';
              agent.timer = 90 + Math.random() * 140;
              this.updateProgressUI();
            }
            continue;
          }

          agent.cursorEl.style.transform = `translate3d(${agent.x.toFixed(1)}px, ${agent.y.toFixed(1)}px, 0)`;
        }
      }

      requestAnimationFrame((t) => this.loop(t));
    }

    showBoxFor(agent) {
      if (!agent.targetEl) return;
      this.positionBox(agent);
      const tag = agent.boxEl.querySelector('.agent-box-tag');
      if (tag) {
        const verb = agent.spec.verbs[currentLang] || agent.spec.verbs.ru;
        tag.textContent = `${agent.spec.name} · ${verb}`;
      }
      const codeEl = agent.boxEl.querySelector('.agent-box-code');
      if (codeEl) codeEl.textContent = '';
      agent.boxEl.classList.add('is-visible');
    }

    positionBox(agent) {
      if (!agent.targetEl) return;
      const rect = agent.targetEl.getBoundingClientRect();
      if (rect.bottom < 30 || rect.top > window.innerHeight - 20) {
        agent.boxEl.classList.remove('is-visible');
        return;
      }
      const pad = 4;
      agent.boxEl.style.left = `${rect.left - pad}px`;
      agent.boxEl.style.top = `${rect.top - pad}px`;
      agent.boxEl.style.width = `${rect.width + pad * 2}px`;
      agent.boxEl.style.height = `${rect.height + pad * 2}px`;
      const placeBottom = rect.top < 95 || agent.targetEl.dataset.agentTarget === 'hero-name';
      agent.boxEl.classList.toggle('tag-bottom', placeBottom);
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

    items.forEach((item) => {
      const preview = item.querySelector('.showcase-preview-video');

      item.addEventListener('mouseenter', () => {
        if (!preview) return;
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
        progressBar.style.width = `${pct.toFixed(1)}%`;
      };
      window.addEventListener('scroll', updateScroll, { passive: true });
      updateScroll();
    }

    const cards = document.querySelectorAll('.card, .telemetry-card, .platform-tile');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      });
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
