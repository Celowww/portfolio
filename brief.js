'use strict';
(() => {
  const versions = {
    ru: {
      rows: [
        ['Задача', 'AI-агент / бот', 'Сайт', 'Моушн / Reels', 'Аудит'],
        ['Срок', '3–7 дней', 'В этом месяце', 'Без спешки'],
        ['Бюджет', 'До 25 000 ₽', '25–60 000 ₽', '60 000+ ₽', 'Обсудим'],
      ],
      title: 'Черновик',
      hello: 'Привет! Хочу обсудить проект.',
      action: 'Открыть в Telegram',
    },
    en: {
      rows: [
        ['Scope', 'AI agent / bot', 'Website', 'Motion / Reels', 'Audit'],
        ['Timeline', '3–7 days', 'This month', 'Flexible'],
        ['Budget', 'Under $300', '$300–700', '$700+', 'Let’s discuss'],
      ],
      title: 'Draft',
      hello: 'Hi! I’d like to discuss a project.',
      action: 'Open in Telegram',
    },
  };
  const brief = document.getElementById('brief');
  const chosen = [0, 1, 3];
  let opened = false;
  function select(group, i) {
    if (!opened) window.revaroTrack?.('brief_open', ['task', 'time', 'budget'][group]);
    opened = true;
    chosen[group] = i;
    update();
  }
  function update() {
    const t = versions[document.documentElement.lang];
    const message = [t.hello];
    t.rows.forEach(([name, ...options], row) => {
      const field = brief.querySelectorAll('fieldset')[row];
      field.querySelectorAll('button').forEach((el, i) => el.setAttribute('aria-pressed', chosen[row] === i));
      message.push(name + ' — ' + options[chosen[row]]);
    });
    brief.querySelector('p').textContent = message.join('\n');
    brief.querySelector('a').href = 'https://t.me/celowwww?text=' + encodeURIComponent(message.join('\n'));
  }
  function build() {
    const t = versions[document.documentElement.lang];
    brief.replaceChildren();
    t.rows.forEach(([name, ...options], row) => {
      const field = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = name;
      field.append(legend);
      options.forEach((v, i) => {
        const button = document.createElement('button');
        button.textContent = v;
        button.onclick = () => select(row, i);
        field.append(button);
      });
      brief.append(field);
    });
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = t.title;
    details.append(summary, document.createElement('p'));
    const a = document.createElement('a');
    a.className = 'primary';
    a.textContent = t.action;
    a.onclick = () =>
      window.revaroTrack?.('brief_submit', t.rows[0][chosen[0] + 1] + ' | ' + t.rows[2][chosen[2] + 1]);
    brief.append(details, a);
    update();
  }
  for (const a of document.querySelectorAll('[data-task]')) a.onclick = () => select(0, +a.dataset.task);
  window.addEventListener('language', build);
  build();
})();
