'use strict';

let siteStatsDays = 14;
const siteNames = { revaro: 'REVARO Cars', 'revaro-ai': 'REVARO AI', portfolio: 'Портфолио' };
const eventNames = {
  pageview: 'Просмотр',
  cta_click: 'Переход в Telegram',
  car_view: 'Открыл авто',
  battle_open: 'Баттл',
  calc_share: 'Поделился расчётом',
  calc_poster: 'Постер калькулятора',
  prompt_copy: 'Скопировал промпт',
  prompt_open: 'Открыл промпт',
  case_open: 'Раскрыл кейс',
  brief_open: 'Начал бриф',
  brief_submit: 'Отправил бриф',
  roi_calc: 'Калькулятор ROI',
  pdf_download: 'Скачал PDF'
};

function sitesView() {
  const wrap = el(content, 'div', null, 'sites-panel');
  const bar = el(wrap, 'div', null, 'subbar');
  for (const d of [7, 14, 30]) {
    button(bar, d + ' дн.', () => { siteStatsDays = d; render(); }, siteStatsDays === d);
  }
  const status = el(wrap, 'p', 'Загружаю статистику сайтов…', 'caption');
  const body = el(wrap, 'div', null, 'sites-body');

  request('rest/v1/rpc/revaro_site_stats', 'POST', { p_days: siteStatsDays })
    .then(res => {
      if (!wrap.isConnected) return;
      status.textContent = res?.at ? `Обновлено ${date(res.at)} · без cookies и персональных данных` : 'Нет данных';
      body.replaceChildren();
      const tot = res?.totals || {};
      const mobPct = tot.pageviews ? Math.round((tot.mobileViews || 0) * 100 / tot.pageviews) + '%' : '—';
      const grid = el(body, 'div', null, 'stats');
      for (const [k, v] of [
        ['Просмотры', format(tot.pageviews || 0)],
        ['Действия', format(tot.actions || 0)],
        ['Переходы / PDF', format(tot.conversions || 0)],
        ['С телефона', mobPct]
      ]) {
        const card = el(grid, 'div', null, 'stat');
        el(card, 'span', k);
        el(card, 'strong', v);
      }

      if (!tot.pageviews && !tot.actions) {
        el(body, 'p', 'События начнут появляться сразу после посещений опубликованных сайтов (localhost и боты исключены).', 'caption');
        return;
      }

      // Daily bars
      const daily = res?.daily || [];
      if (daily.length) {
        const box = el(body, 'div', null, 'panel-card');
        el(box, 'h3', 'Трафик по дням');
        const max = Math.max(1, ...daily.map(r => (r.pageviews || 0)));
        const chart = el(box, 'div', null, 'sites-bars');
        for (const r of daily) {
          const col = el(chart, 'div', null, 'sites-bar-col');
          const fill = el(col, 'span', null, 'sites-bar-fill');
          fill.style.height = Math.max(4, Math.round((r.pageviews || 0) * 100 / max)) + '%';
          col.title = `${r.day}: ${r.pageviews || 0} просм., ${r.actions || 0} действ.`;
          el(col, 'small', (r.day || '').slice(5));
        }
      }

      // Breakdown by site
      const sites = res?.sites || [];
      if (sites.length) {
        const box = el(body, 'div', null, 'panel-card');
        el(box, 'h3', 'По сайтам');
        const list = el(box, 'div', null, 'sites-list');
        for (const s of sites) {
          const row = el(list, 'div', null, 'sites-row');
          el(row, 'strong', siteNames[s.site] || s.site);
          el(row, 'span', `${format(s.pageviews || 0)} просм. · ${format(s.actions || 0)} действ. · ${format(s.conversions || 0)} CTA`);
        }
      }

      // Sources & UTM
      const sources = res?.sources || [];
      if (sources.length) {
        const box = el(body, 'div', null, 'panel-card');
        el(box, 'h3', 'Источники и UTM');
        const list = el(box, 'div', null, 'sites-list');
        for (const s of sources) {
          const row = el(list, 'div', null, 'sites-row');
          el(row, 'strong', s.source);
          el(row, 'span', format(s.count));
        }
      }

      // Top events
      const events = res?.events || [];
      if (events.length) {
        const box = el(body, 'div', null, 'panel-card');
        el(box, 'h3', 'События');
        const list = el(box, 'div', null, 'sites-list');
        for (const e of events) {
          const row = el(list, 'div', null, 'sites-row');
          el(row, 'strong', `${siteNames[e.site] || e.site} · ${eventNames[e.event] || e.event}`);
          el(row, 'span', format(e.count));
        }
      }

      // Top targets (cars / prompts / briefs)
      const targets = res?.targets || [];
      if (targets.length) {
        const box = el(body, 'div', null, 'panel-card');
        el(box, 'h3', 'Популярные модели, промпты и цели');
        const list = el(box, 'div', null, 'sites-list');
        for (const t of targets) {
          const row = el(list, 'div', null, 'sites-row');
          el(row, 'strong', `${eventNames[t.event] || t.event}: ${t.target}`);
          el(row, 'span', `${siteNames[t.site] || t.site} · ${format(t.count)}`);
        }
      }
    })
    .catch(err => {
      if (!wrap.isConnected) return;
      status.textContent = err?.message || 'Не удалось загрузить статистику сайтов.';
    });
}

function computeWeeklySummary() {
  const cutoff = Date.now() - 7 * 86400000;
  let totalSubs = 0;
  let totalSubsDelta = 0;
  let hasDelta = false;
  let recentCount = 0;
  let recentViews = 0;
  let best = null;
  const perPlatform = [];

  for (const [key, label] of Object.entries(labels)) {
    const p = data?.own?.[key];
    if (!p) continue;
    const subs = Number(p.subs);
    if (Number.isFinite(subs)) totalSubs += subs;
    const tl = (p.timeline || []).filter(pt => Number.isFinite(Date.parse(pt.t)) && Number.isFinite(Number(pt.subs)));
    let delta = null;
    if (tl.length >= 2) {
      const old = tl.find(pt => Date.parse(pt.t) >= cutoff) || tl[0];
      const latest = tl[tl.length - 1];
      delta = Number(latest.subs) - Number(old.subs);
      totalSubsDelta += delta;
      hasDelta = true;
    }
    const items = p.items || [];
    for (const it of items) {
      const v = Number(it.views) || 0;
      const pub = Date.parse(it.published_at || '');
      if (Number.isFinite(pub) && pub >= cutoff) {
        recentCount++;
        recentViews += v;
      }
      if (!best || v > best.views) {
        best = { platform: label, title: (it.title || 'Выпуск').slice(0, 56), views: v, recent: Number.isFinite(pub) && pub >= cutoff };
      }
    }
    perPlatform.push({ label, subs: Number.isFinite(subs) ? subs : null, delta, items: items.length });
  }

  return {
    channelName: channel === 'ai' ? 'REVARO AI' : 'REVARO Авто',
    totalSubs,
    totalSubsDelta: hasDelta ? totalSubsDelta : null,
    recentCount,
    avgViews: recentCount ? Math.round(recentViews / recentCount) : null,
    recentViews,
    best,
    perPlatform
  };
}

function drawStatsCardPng(sum) {
  const W = 1200, H = 675;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const isAi = channel === 'ai';
  const accent = isAi ? '#8fa3ff' : '#f59e0b';

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#07090f');
  bg.addColorStop(1, '#101420');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 520);
  glow.addColorStop(0, isAi ? 'rgba(99,118,255,0.28)' : 'rgba(245,158,11,0.22)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = accent;
  ctx.font = '800 30px Inter, -apple-system, sans-serif';
  ctx.fillText(sum.channelName, 64, 82);
  ctx.fillStyle = '#9aa3b2';
  ctx.font = '600 18px ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('СВОДКА ЗА 7 ДНЕЙ · ' + new Date().toLocaleDateString('ru-RU'), W - 64, 78);
  ctx.textAlign = 'left';

  const cards = [
    ['Подписчики (5 площадок)', format(sum.totalSubs)],
    ['Прирост за 7 дней', sum.totalSubsDelta == null ? '—' : (sum.totalSubsDelta >= 0 ? '+' : '') + format(sum.totalSubsDelta)],
    ['Средний охват выпуска', sum.avgViews == null ? '—' : format(sum.avgViews)],
    ['Новых выпусков (7 дн.)', format(sum.recentCount)]
  ];
  cards.forEach(([k, v], i) => {
    const x = 64 + (i % 2) * 548;
    const y = 136 + Math.floor(i / 2) * 164;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath();
    ctx.roundRect(x, y, 524, 140, 22);
    ctx.fill();
    ctx.strokeStyle = i === 1 ? accent : 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#9aa3b2';
    ctx.font = '500 20px Inter, -apple-system, sans-serif';
    ctx.fillText(k, x + 30, y + 48);
    ctx.fillStyle = i === 1 ? accent : '#fff';
    ctx.font = '800 46px Inter, -apple-system, sans-serif';
    ctx.fillText(v, x + 30, y + 108);
  });

  if (sum.best) {
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.beginPath();
    ctx.roundRect(64, 476, 1072, 106, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.stroke();
    ctx.fillStyle = '#9aa3b2';
    ctx.font = '600 17px ui-monospace, monospace';
    ctx.fillText(`ЛИДЕР · ${sum.best.platform.toUpperCase()}`, 94, 514);
    ctx.fillStyle = '#fff';
    ctx.font = '700 26px Inter, -apple-system, sans-serif';
    ctx.fillText(`${sum.best.title} — ${format(sum.best.views)} просм.`, 94, 554);
  }

  ctx.fillStyle = '#9aa3b2';
  ctx.font = '600 18px ui-monospace, monospace';
  ctx.fillText(isAi ? 'celowww.github.io/revaro-ai' : 'celowww.github.io/revaro', 64, 632);
  ctx.textAlign = 'right';
  ctx.fillStyle = accent;
  ctx.fillText('celowww.github.io/portfolio', W - 64, 632);

  canvas.toBlob(blob => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revaro-${channel}-weekly-card.png`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
}

function weeklyView() {
  const sum = computeWeeklySummary();
  const wrap = el(content, 'div', null, 'sites-panel');
  const head = el(wrap, 'div', null, 'subbar');
  const exportBtn = button(head, 'Скачать карточку статистики (PNG)', () => drawStatsCardPng(sum));
  exportBtn.className = 'primary';

  const grid = el(wrap, 'div', null, 'stats');
  for (const [k, v] of [
    ['Подписчики (5 площ.)', format(sum.totalSubs)],
    ['Прирост за 7 дней', sum.totalSubsDelta == null ? '—' : (sum.totalSubsDelta >= 0 ? '+' : '') + format(sum.totalSubsDelta)],
    ['Новых выпусков (7 дн.)', format(sum.recentCount)],
    ['Средний охват выпуска', sum.avgViews == null ? '—' : format(sum.avgViews)]
  ]) {
    const card = el(grid, 'div', null, 'stat');
    el(card, 'span', k);
    el(card, 'strong', v);
  }

  if (sum.best) {
    const box = el(wrap, 'div', null, 'panel-card');
    el(box, 'h3', 'Лучший ролик по просмотрам');
    el(box, 'p', `${sum.best.platform} · ${sum.best.title} — ${format(sum.best.views)} просм.`);
  }

  const platBox = el(wrap, 'div', null, 'panel-card');
  el(platBox, 'h3', 'Динамика по площадкам (7 дней)');
  const list = el(platBox, 'div', null, 'sites-list');
  for (const p of sum.perPlatform) {
    const row = el(list, 'div', null, 'sites-row');
    el(row, 'strong', p.label);
    const dStr = p.delta == null ? '—' : (p.delta >= 0 ? '+' : '') + format(p.delta);
    el(row, 'span', `${p.subs == null ? '—' : format(p.subs)} подп. (${dStr})`);
  }
  el(wrap, 'p', 'Карточка PNG содержит только публичные сводные цифры — без токенов, почты и приватных заметок.', 'caption');
}
