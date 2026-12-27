'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const html = document.documentElement;
  const text = (ru, en) => (html.lang === 'en' ? en : ru);
  const language = all('[data-lang]');
  const fields = all('[data-en]').map((el) => [el, el.textContent]);
  const labels = all('[data-label]').map((el) => [el, el.getAttribute('aria-label')]);
  const alts = all('[data-alt]').map((el) => [el, el.alt]);
  function translate(lang) {
    html.lang = lang;
    document.title = text('REVARO MEDIA · Портфолио Никиты', 'REVARO MEDIA · Nikita’s portfolio');
    for (const [el, ru] of fields) el.textContent = text(ru, el.dataset.en);
    for (const [el, ru] of labels) {
      el.title = text(ru, el.dataset.label);
      el.setAttribute('aria-label', el.title);
    }
    for (const [el, ru] of alts) el.alt = text(ru, el.dataset.alt);
    for (const b of language) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    window.dispatchEvent(new Event('language'));
  }
  for (const b of language)
    b.onclick = () => {
      translate(b.dataset.lang);
      try {
        localStorage.setItem('revaro.portfolio.lang', html.lang);
      } catch {}
    };
  try {
    if (localStorage.getItem('revaro.portfolio.lang') === 'en') translate('en');
  } catch {}

  // Keep the existing five-tap route. Authentication belongs to the account app.
  let taps = 0,
    lastTap = 0;
  document.querySelector('.nav-brand').addEventListener('click', (event) => {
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
  const links = $('links');
  function menu(open) {
    $('menu').setAttribute('aria-expanded', open);
    links.classList.toggle('open', open);
  }
  $('menu').onclick = () => menu(!links.classList.contains('open'));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#menu')) menu(false);
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('nav')) menu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      menu(false);
      $('menu').focus();
    }
  });
  const nav = all('#links a');
  function scroll() {
    $('bar').classList.toggle('raised', scrollY > 24);
    let active;
    for (const a of nav) if ($(a.hash.slice(1)).getBoundingClientRect().top < innerHeight * 0.38) active = a;
    for (const a of nav) {
      if (a === active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', scroll, { passive: true });
  scroll();
  const copy = $('copy-tg');
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText('@celowwww');
      copy.firstChild.nodeValue = text('Скопировано', 'Copied');
      clearTimeout(reset);
      reset = setTimeout(() => {
        copy.firstChild.nodeValue = '@celowwww';
      }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(copy.firstChild);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  for (const stage of all('.stage')) {
    const buttons = [...stage.querySelectorAll('button')];
    const current = stage.querySelector('img');
    let revision = 0;
    for (const b of buttons)
      b.onclick = async () => {
        const serial = ++revision;
        const image = new Image();
        const f = b.dataset.scene;
        stage.setAttribute('aria-busy', 'true');
        stage.querySelector('.problem')?.remove();
        image.src = 'assets/' + f + '.webp';
        try {
          await image.decode();
          if (serial !== revision) return;
          current.src = image.src;
          current.hidden = false;
          stage.dataset.selected = f;
          for (const other of buttons) other.setAttribute('aria-pressed', b === other);
          if (!motion.matches) current.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 280 });
        } catch {
          if (serial !== revision) return;
          const note = document.createElement('span');
          note.className = 'problem';
          note.setAttribute('role', 'status');
          note.textContent = text(
            'Кадр недоступен. Попробуй ещё раз.',
            'Preview unavailable. Please try again.',
          );
          stage.append(note);
        } finally {
          if (serial === revision) stage.setAttribute('aria-busy', 'false');
        }
      };
  }
  const filters = all('[data-filter]');
  for (const b of filters)
    b.onclick = () => {
      for (const other of filters) other.setAttribute('aria-pressed', other === b);
      for (const item of all('[data-topic]'))
        item.hidden = b.dataset.filter !== 'all' && item.dataset.topic !== b.dataset.filter;
    };
  for (const d of all('dialog')) {
    d.querySelector('.close').onclick = () => d.close();
    d.addEventListener('click', (e) => {
      const r = d.getBoundingClientRect();
      if (
        e.target === d &&
        (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      )
        d.close();
    });
  }
  $('process').onclick = () => $('steps').showModal();

  const films = all('.film');
  const player = $('player');
  const video = $('film');
  let index = 0;
  function show(n) {
    index = (n + films.length) % films.length;
    const item = films[index];
    $('video-title').textContent = item.querySelector('[data-en]').textContent;
    $('count').textContent = index + 1 + ' / ' + films.length;
    $('failed').hidden = true;
    video.poster = item.querySelector('img').src;
    video.src = 'assets/revaro-' + item.dataset.film + '.mp4';
    if (!player.open) player.showModal();
    video.play().catch(() => {
      /* Native controls remain available if playback requires a tap. */
    });
  }
  video.onerror = () => {
    if (player.open && video.hasAttribute('src')) $('failed').hidden = false;
  };
  $('trailer').onclick = () => show(0);
  $('prev').onclick = () => show(index - 1);
  $('next').onclick = () => show(index + 1);
  player.onkeydown = (e) => {
    if (e.target === video) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  };
  player.onclose = () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  };
  films.forEach((item, i) => {
    const preview = item.querySelector('video');
    function stop() {
      item.classList.remove('playing');
      preview.pause();
    }
    item.onpointerenter = (e) => {
      if (
        motion.matches ||
        e.pointerType !== 'mouse' ||
        navigator.connection?.saveData ||
        /2g/.test(navigator.connection?.effectiveType) ||
        player.open
      )
        return;
      if (!preview.src) preview.src = 'assets/revaro-' + item.dataset.film + '.mp4';
      preview
        .play()
        .then(() => {
          if (!preview.paused) item.classList.add('playing');
        })
        .catch(stop);
    };
    item.onpointerleave = stop;
    item.onclick = () => {
      stop();
      show(i);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
  });
})();
