'use strict';
(() => {
  let currentLang = document.documentElement.lang;
  const TRANSLATIONS = {
    ru: { 'dock.done': 'Готово', 'dock.building': 'Блоки' },
    en: { 'dock.done': 'Complete', 'dock.building': 'Blocks' },
  };
  // Visual replay only. All content and controls work independently of the animation.
  const BUILD_SNIPPETS = {
    'hero-name': 'layout({ font: "Unbounded", weight: 570 })',
    portrait: 'light.portrait({ exposure: 1.0, color: "amber" })',
    'hero-role': 'syncLanguage(["ru", "en"])',
    'hero-manifesto': 'renderCopy({ author: "Nikita" })',
    'hero-cta': 'bindLinks("#flagship", "#contact")',
    trailer: 'loadReels({ count: 6, fps: 60 })',
    'flagship-main': 'setScene("garage", { headlights: true })',
    'flagship-ai-main': 'setMaterial("hummingbird", "glass")',
    'about-story': 'compose("REVARO", ["cars","ai"])',
    contact: 'prepareBrief({ send: false })',
  };
  const BUILD_SPEED = 0.91;
  const APPROACH_MS = 360 / BUILD_SPEED;
  const CHARS_PER_MS = 0.068 * BUILD_SPEED;

  class AgentSwarm {
    constructor() {
      this.phaseLabelEl = document.getElementById('dock-phase-label');
      this.progressTextEl = document.getElementById('dock-progress-text');
      this.barFillEl = document.getElementById('dock-bar-fill');
      this.replayBtn = document.getElementById('dock-replay');
      this.skipBtn = document.getElementById('dock-skip');
      this.hideBtn = document.getElementById('dock-hide');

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
        {
          name: 'grid-engine',
          color: '#F472B6',
          verbs: { ru: 'выравнивает отступы', en: 'aligning spacing' },
        },
        { name: 'shader-ops', color: '#FB923C', verbs: { ru: 'рендерит свет', en: 'rendering light' } },
        { name: 'i18n-sync', color: '#2DD4BF', verbs: { ru: 'синхронит RU/EN', en: 'syncing RU/EN' } },
      ];

      this.init();
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      motion.addEventListener('change', (e) => {
        if (e.matches) this.completeAllImmediately();
      });
    }

    init() {
      // Keep each role attached to its own work, even after scrolling or replay.
      this.assignments = new Map();
      const roles = {
        'ui-architect': ['hero-name', 'flagship-main', 'srv-2'],
        'ai-orchestrator': ['hero-cta', 'sys-1', 'sys-8', 'srv-1'],
        'motion-60fps': ['trailer', 'film-1', 'film-4', 'sys-2', 'srv-3'],
        'copy-agent': ['hero-manifesto', 'about-story'],
        'design-token': ['film-2', 'film-5', 'sys-4'],
        'revaro-bot': ['sys-3', 'sys-7', 'contact'],
        'qa-verifier': ['film-3', 'film-6'],
        'grid-engine': ['systems-filter'],
        'shader-ops': ['portrait', 'flagship-ai-main', 'sys-5'],
        'i18n-sync': ['hero-role', 'sys-6'],
      };
      this.nearby = new Set();
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.nearby.add(entry.target);
            else this.nearby.delete(entry.target);
          }
          this.schedule();
        },
        { rootMargin: '-70px 0px -10px' },
      );

      for (const spec of this.roster) {
        const boxEl = this.createBoxEl(spec);
        boxEl.setAttribute('aria-hidden', 'true');
        boxEl.append(this.createCursorEl(spec));
        const agent = { spec, boxEl, targetEl: null };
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
      this.skipBtn.addEventListener('click', () => this.completeAllImmediately());
      this.hideBtn?.addEventListener('click', () => {
        this.isVisible = !this.isVisible;
        this.updateEye();
        for (const agent of this.agents) agent.boxEl.hidden = !this.isVisible;
      });
    }

    updateEye() {
      const label = this.isVisible
        ? ['Скрыть курсоры', 'Hide cursors']
        : ['Показать курсоры', 'Show cursors'];
      this.hideBtn.setAttribute('aria-pressed', !this.isVisible);
      this.hideBtn.title = label[currentLang === 'ru' ? 0 : 1];
      this.hideBtn.setAttribute('aria-label', this.hideBtn.title);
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
      if (scrollToTop) window.scrollTo({ top: 0, behavior: 'instant' });
      this.isVisible = true;
      this.updateEye();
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
      this.updateEye();
      this.updateProgressUI();
      for (const agent of this.agents) {
        if (!agent.targetEl) continue;
        // Switching languages replaces the text nodes of some targets.
        if (!agent.boxEl.isConnected) agent.targetEl.append(agent.boxEl);
        this.label(agent);
      }
    }

    label({ spec, boxEl }) {
      boxEl.querySelector('.agent-box-tag').textContent = spec.verbs[currentLang] || spec.verbs.ru;
    }

    updateProgressUI() {
      const total = this.targets.length || 1;
      const built = this.builtSet.size;
      let completed = built;
      for (const fraction of this.partial.values()) completed += fraction;
      const pct = built === total ? 100 : Math.min(99, Math.floor((completed / total) * 100));
      const isDone = built >= total;
      const dict = TRANSLATIONS[currentLang];

      if (this.lastProgress === pct && this.lastBuilt === built && this.lastLang === currentLang) return;
      this.lastProgress = pct;
      this.lastBuilt = built;
      this.lastLang = currentLang;
      if (this.progressTextEl) this.progressTextEl.textContent = built + ' / ' + total;
      if (this.barFillEl) this.barFillEl.style.width = `${pct}%`;
      if (this.phaseLabelEl) {
        this.phaseLabelEl.textContent = isDone ? dict['dock.done'] : dict['dock.building'];
      }
      this.skipBtn.disabled = this.hideBtn.disabled = isDone;
      document.getElementById('dock').classList.toggle('done', isDone);
    }

    schedule() {
      if (!document.hidden && !this.frame) this.frame = requestAnimationFrame((now) => this.build(now));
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
          const chars = Math.min(
            agent.code.length,
            Math.floor(Math.max(0, elapsed - APPROACH_MS) * CHARS_PER_MS),
          );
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
        if (this.claimedSet.size >= (window.innerWidth < 720 ? 2 : 4)) break;
        if (!this.partial.has(el) && now < this.nextArrival) continue;
        const agent = this.assignments.get(el.dataset.agentTarget) || this.agents[0];
        if (agent.targetEl) continue;
        if (!this.partial.has(el)) this.nextArrival = now + 235 / BUILD_SPEED;
        this.claimedSet.add(el);
        agent.targetEl = el;
        agent.code = BUILD_SNIPPETS[el.dataset.agentTarget] || 'render("' + el.dataset.agentTarget + '")';
        // Keep the cursor, typing and final hold on the same clock.
        agent.duration = APPROACH_MS + agent.code.length / CHARS_PER_MS + 320 / BUILD_SPEED;
        const offset = (this.partial.get(el) || 0) * agent.duration;
        agent.start = now - offset;
        this.partial.set(el, offset / agent.duration);
        agent.boxEl.style.setProperty('--elapsed', offset + 'ms');
        agent.boxEl.style.setProperty('--approach-time', APPROACH_MS + 'ms');
        agent.boxEl.style.setProperty('--build-time', agent.duration + 'ms');
        agent.chars = Math.min(
          agent.code.length,
          Math.floor(Math.max(0, offset - APPROACH_MS) * CHARS_PER_MS),
        );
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

  // A local, opt-in walkthrough. Manual navigation always takes priority.
  function setupTour(agents) {
    const $ = (id) => document.getElementById(id);
    const panel = $('tour-panel');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let token = 0,
      raf = 0;
    function stop() {
      if (panel.hidden) return;
      token++;
      cancelAnimationFrame(raf);
      panel.hidden = true;
    }
    $('tour-stop').onclick = stop;
    for (const kind of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'pagehide']) {
      window.addEventListener(
        kind,
        (e) => {
          if (e.target.closest?.('#tour-stop') && e.key !== 'Escape') return;
          stop();
        },
        { passive: true },
      );
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
    });
    $('tour').onclick = () => {
      const current = ++token;
      const english = currentLang === 'en';
      const find = (s) => document.querySelector(s);
      // Measure again on each run so phones can visit each column separately.
      const narrow =
        Math.abs(find('.garage').getBoundingClientRect().top - find('.bird').getBoundingClientRect().top) >
        40;
      const stops = [];
      let duration = 0;
      function add(selector, ru, en, seconds, actions = []) {
        const node = find(selector);
        const box = node.getBoundingClientRect();
        const header = $('bar').offsetHeight;
        const y = box.top + scrollY - header - Math.max(12, (innerHeight - header - box.height) / 2);
        const target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, y));
        stops.push({ target, title: english ? en : ru, start: duration, actions });
        duration += seconds * 1000;
      }
      const press = (name) => find('[data-scene="' + name + '"]').click();
      if (reduced.matches) {
        agents.completeAllImmediately();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else agents.startFreshBuild(true);
      find('[data-filter=all]').click();
      press('hall');
      press('bird-glass');
      add('.hero', 'Рой агентов', 'Agent swarm', 4.5);
      add('.garage', 'REVARO CARS', 'REVARO CARS', 5.5, [
        [1600, 'hall-off'],
        [2700, 'hall'],
        [3650, 'hall-open'],
      ]);
      add('.bird', 'REVARO AI', 'REVARO AI', 5.5, [
        [1600, 'bird-gold'],
        [2900, 'bird-paper'],
        [4200, 'bird-glass'],
      ]);
      const rows = new Set();
      for (const item of document.querySelectorAll('.film')) {
        const y = Math.round(item.getBoundingClientRect().top);
        if (!rows.has(y))
          add(
            '[data-film="' + item.dataset.film + '"]',
            'Монтаж · 60 FPS',
            'Motion · 60 FPS',
            narrow ? 3.2 : 4.5,
          );
        rows.add(y);
      }
      if (narrow) add('.bio', 'За кадром', 'Behind the scenes', 3.8);
      add('#systems', 'Инструменты', 'Tools', 5.2);
      add('.service-list', 'Услуги', 'Services', 4.5);
      add('#brief', 'Обсудим проект?', 'Let’s talk.', 4);
      panel.hidden = false;
      $('tour-stop').focus({ preventScroll: true });
      const start = performance.now();
      let i = -1,
        from = 0,
        action = 0,
        lastSecond = -1;
      function frame(now) {
        if (current !== token) return;
        const elapsed = now - start;
        if (elapsed >= duration) {
          agents.completeAllImmediately();
          stop();
          return;
        }
        while (stops[i + 1] && elapsed >= stops[i + 1].start) {
          from = scrollY;
          action = 0;
          i++;
          $('tour-caption').textContent = stops[i].title;
        }
        if (i >= 0) {
          const s = stops[i],
            t = elapsed - s.start;
          const k = reduced.matches ? 1 : Math.min(1, t / 920);
          const top = from + (s.target - from) * (1 - Math.cos(k * Math.PI)) * 0.5;
          if (Math.abs(scrollY - top) > 1) window.scrollTo({ top, behavior: 'instant' });
          while (s.actions[action] && t >= s.actions[action][0]) press(s.actions[action++][1]);
        }
        const second = Math.ceil((duration - elapsed) / 1000);
        if (second !== lastSecond) {
          $('tour-time').textContent = Math.floor(second / 60) + ':' + String(second % 60).padStart(2, '0');
          lastSecond = second;
        }
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
    };
  }

  const swarm = new AgentSwarm();
  setupTour(swarm);
  window.addEventListener('language', () => {
    currentLang = document.documentElement.lang;
    swarm.updateDockLabels();
  });
})();
