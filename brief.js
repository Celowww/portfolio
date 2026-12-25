'use strict';
(() => {
  const I18N = {
    ru: {
      title: 'Быстрый бриф в 3 клика',
      tag: 'Без форм и звонков',
      taskLabel: '1. Что нужно сделать',
      timeLabel: '2. Когда нужен запуск',
      budgetLabel: '3. Ориентир бюджета',
      cta: 'Отправить бриф в Telegram',
      etas: ['Срок: 5–10 дней', 'Срок: 4–7 дней', 'Срок: 1–3 дня'],
      tasks: ['AI-агент / бот', 'Сайт под ключ', 'Моушн / Reels', 'Аудит и связка'],
      times: ['Срочно (3–7 дней)', 'В этом месяце', 'Без спешки'],
      budgets: ['до 25 000 ₽', '25–60 000 ₽', '60 000+ ₽', 'Обсудим'],
      build: (t, d, b) => `Привет! Хочу обсудить задачу.\nФормат: ${t}\nСрок: ${d}\nБюджет: ${b}\nПодробности:`
    },
    en: {
      title: 'Quick 3-click brief',
      tag: 'No forms or calls',
      taskLabel: '1. What do you need',
      timeLabel: '2. Target timeline',
      budgetLabel: '3. Budget range',
      cta: 'Send brief on Telegram',
      etas: ['Timeline: 5–10 days', 'Timeline: 4–7 days', 'Timeline: 1–3 days'],
      tasks: ['AI Agent / Bot', 'Turnkey Website', 'Motion / Reels', 'Audit & Pipeline'],
      times: ['ASAP (3–7 days)', 'This month', 'Flexible'],
      budgets: ['Under $300', '$300–700', '$700+', 'Let’s discuss'],
      build: (t, d, b) => `Hi! I'd like to discuss a project.\nScope: ${t}\nTimeline: ${d}\nBudget: ${b}\nDetails:`
    }
  };

  let state = { task: 0, time: 1, budget: 3, touched: false };

  function langKey() {
    return document.documentElement.lang === 'en' ? 'en' : 'ru';
  }

  function updateServiceEtas() {
    const t = I18N[langKey()];
    document.querySelectorAll('#services .service-card').forEach((card, i) => {
      let badge = card.querySelector('.service-eta');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'service-eta';
        const h3 = card.querySelector('.service-title');
        if (h3) card.insertBefore(badge, h3);
      }
      badge.textContent = t.etas[i] || '';
    });
  }

  function init() {
    const container = document.querySelector('#contact .contact-container');
    const actions = container?.querySelector('.contact-actions');
    const tgLink = actions?.querySelector('a[href*="t.me/celowwww"]');
    if (!container || !actions || !tgLink) return;

    const box = document.createElement('div');
    box.className = 'brief-box';
    box.innerHTML = `
      <div class="brief-head">
        <p class="brief-title" data-b="title"></p>
        <span class="brief-step-tag" data-b="tag"></span>
      </div>
      <div class="brief-rows">
        <div class="brief-group"><span class="brief-label" data-b="taskLabel"></span><div class="brief-pills" data-g="task"></div></div>
        <div class="brief-group"><span class="brief-label" data-b="timeLabel"></span><div class="brief-pills" data-g="time"></div></div>
        <div class="brief-group"><span class="brief-label" data-b="budgetLabel"></span><div class="brief-pills" data-g="budget"></div></div>
      </div>
      <div class="brief-preview" data-b="preview"></div>
    `;
    container.insertBefore(box, actions);

    function render() {
      const t = I18N[langKey()];
      box.querySelector('[data-b="title"]').textContent = t.title;
      box.querySelector('[data-b="tag"]').textContent = t.tag;
      box.querySelector('[data-b="taskLabel"]').textContent = t.taskLabel;
      box.querySelector('[data-b="timeLabel"]').textContent = t.timeLabel;
      box.querySelector('[data-b="budgetLabel"]').textContent = t.budgetLabel;

      const map = [['task', t.tasks], ['time', t.times], ['budget', t.budgets]];
      for (const [key, list] of map) {
        const wrap = box.querySelector(`[data-g="${key}"]`);
        wrap.replaceChildren();
        list.forEach((label, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'brief-pill';
          btn.textContent = label;
          btn.setAttribute('aria-pressed', String(state[key] === idx));
          btn.onclick = () => {
            if (!state.touched) {
              state.touched = true;
              window.revaroTrack?.('brief_open', key);
            }
            state[key] = idx;
            render();
          };
          wrap.append(btn);
        });
      }

      const msg = t.build(t.tasks[state.task], t.times[state.time], t.budgets[state.budget]);
      box.querySelector('[data-b="preview"]').textContent = msg;
      tgLink.href = 'https://t.me/celowwww?text=' + encodeURIComponent(msg);
      const labelEl = tgLink.querySelector('[data-i18n="contact.cta"]');
      if (labelEl && state.touched) labelEl.textContent = t.cta;
      updateServiceEtas();
    }

    tgLink.addEventListener('click', () => {
      if (state.touched) {
        const t = I18N[langKey()];
        window.revaroTrack?.('brief_submit', `${t.tasks[state.task]} | ${t.budgets[state.budget]}`);
      }
    });

    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
