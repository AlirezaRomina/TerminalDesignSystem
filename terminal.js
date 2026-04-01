/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PHOSPHOR DESIGN SYSTEM — JavaScript Utilities
 *  terminal.js
 *
 *  Vanilla JS component helpers. No dependencies. Drop in any project.
 *
 *  Table of Contents:
 *    1.  TabSystem        — Tab switching with lazy load callback
 *    2.  TypeSelector     — Exclusive button group (radio-style)
 *    3.  TallyRenderer    — Dot-based tally display
 *    4.  Toast            — Ephemeral notification messages
 *    5.  CursorBlink      — Programmatic cursor elements
 *    6.  Spinner          — ASCII-style text spinner
 *    7.  ModalManager     — Modal open / close
 *    8.  PhosphorReveal   — Animate elements into view (CRT warm-up)
 *    9.  Countdown        — Midnight reset countdown
 *   10.  formatDate       — ISO date helpers
 * ─────────────────────────────────────────────────────────────────────────────
 */

'use strict';

/* ══════════════════════════════════════════════════════════════════════════════
   1. TAB SYSTEM
   Wires up a tab bar to tab panels with optional lazy-load callbacks.

   Usage:
     const tabs = new TabSystem({
       tabSelector:   '.tab-btn',
       panelSelector: '.tab-panel',
       onSwitch: (tabId) => {
         if (tabId === 'history') loadHistory();
       },
     });
══════════════════════════════════════════════════════════════════════════════ */

class TabSystem {
  constructor({ tabSelector, panelSelector, onSwitch = null, initialTab = null } = {}) {
    this.tabs   = document.querySelectorAll(tabSelector);
    this.panels = document.querySelectorAll(panelSelector);
    this.onSwitch  = onSwitch;
    this.activeTab = null;

    this.tabs.forEach(btn => {
      btn.addEventListener('click', () => this.activate(btn.dataset.tab));
    });

    const firstActive = [...this.tabs].find(b => b.classList.contains('active'));
    this.activeTab = firstActive?.dataset.tab ?? initialTab ?? this.tabs[0]?.dataset.tab;
  }

  activate(tabId) {
    this.tabs.forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    this.panels.forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
    const prev = this.activeTab;
    this.activeTab = tabId;
    if (this.onSwitch && tabId !== prev) this.onSwitch(tabId, prev);
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   2. TYPE SELECTOR (exclusive button group)
   One active button at a time. Fires onChange with the selected value.

   Usage:
     const selector = new TypeSelector({
       containerSelector: '.type-selector',
       buttonSelector:    '.type-btn',
       activeClass:       'active',
       onChange: (value) => console.log('Selected:', value),
     });
     selector.getValue(); // → 'Phone'
     selector.setValue('Chat');
══════════════════════════════════════════════════════════════════════════════ */

class TypeSelector {
  constructor({
    containerSelector,
    buttonSelector = '.type-btn',
    activeClass    = 'active',
    onChange       = null,
  } = {}) {
    this.container   = document.querySelector(containerSelector);
    this.buttons     = this.container?.querySelectorAll(buttonSelector) ?? [];
    this.activeClass = activeClass;
    this.onChange    = onChange;
    this._value      = null;

    this.buttons.forEach(btn => {
      btn.addEventListener('click', () => this.setValue(btn.dataset.type ?? btn.textContent.trim()));
    });

    const firstActive = [...this.buttons].find(b => b.classList.contains(activeClass));
    if (firstActive) this._value = firstActive.dataset.type ?? firstActive.textContent.trim();
  }

  getValue() { return this._value; }

  setValue(value) {
    this.buttons.forEach(btn => {
      const btnValue = btn.dataset.type ?? btn.textContent.trim();
      btn.classList.toggle(this.activeClass, btnValue === value);
    });
    const prev = this._value;
    this._value = value;
    if (this.onChange && value !== prev) this.onChange(value);
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   3. TALLY RENDERER
   Converts a ticket count into grouped phosphor dots.

   Usage:
     const tally = new TallyRenderer({
       dotsContainer: document.getElementById('tallyDots'),
       countDisplay:  document.getElementById('tallyCount'),
       groupSize: 5,
     });
     tally.render(17);
══════════════════════════════════════════════════════════════════════════════ */

class TallyRenderer {
  constructor({
    dotsContainer,
    countDisplay = null,
    groupSize    = 5,
    dotClass     = 'dot',
    groupClass   = 'dot-group',
  } = {}) {
    this.dotsContainer = dotsContainer;
    this.countDisplay  = countDisplay;
    this.groupSize     = groupSize;
    this.dotClass      = dotClass;
    this.groupClass    = groupClass;
  }

  render(count) {
    if (this.countDisplay) this.countDisplay.textContent = count;
    if (!this.dotsContainer) return;

    this.dotsContainer.innerHTML = '';

    const fullGroups = Math.floor(count / this.groupSize);
    const remainder  = count % this.groupSize;

    for (let g = 0; g < fullGroups; g++) {
      this.dotsContainer.appendChild(this._makeGroup(this.groupSize));
    }
    if (remainder > 0) {
      this.dotsContainer.appendChild(this._makeGroup(remainder));
    }
  }

  _makeGroup(size) {
    const group = document.createElement('div');
    group.className = this.groupClass;
    for (let i = 0; i < size; i++) {
      const dot = document.createElement('div');
      dot.className = this.dotClass;
      group.appendChild(dot);
    }
    return group;
  }

  /** Animate a new dot appearing (briefly flash on add) */
  renderWithPop(count) {
    this.render(count);
    const allDots = this.dotsContainer.querySelectorAll(`.${this.dotClass}`);
    const lastDot = allDots[allDots.length - 1];
    if (lastDot) {
      lastDot.style.transform = 'scale(1.6)';
      lastDot.style.transition = 'transform 200ms ease-out';
      setTimeout(() => { lastDot.style.transform = 'scale(1)'; }, 180);
    }
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   4. TOAST NOTIFICATIONS
   Ephemeral status messages that auto-dismiss.

   Usage:
     Toast.show('Ticket logged.', 'ok');
     Toast.show('Connection lost.', 'error', 6000);
     Toast.show('Low on tickets.', 'warn');
     Toast.show('Syncing...', 'info');
══════════════════════════════════════════════════════════════════════════════ */

class Toast {
  static _container = null;

  static _ensureContainer() {
    if (!Toast._container) {
      Toast._container = document.createElement('div');
      Toast._container.className = 'toast-container';
      document.body.appendChild(Toast._container);
    }
    return Toast._container;
  }

  /**
   * @param {string} message
   * @param {'ok'|'warn'|'error'|'info'} type
   * @param {number} duration  ms before auto-dismiss (default 3500)
   */
  static show(message, type = 'ok', duration = 3500) {
    const container = Toast._ensureContainer();

    const prefixMap = { ok: '✓', warn: '⚠', error: '✕', info: 'ℹ' };
    const prefix    = prefixMap[type] ?? '»';

    const el = document.createElement('div');
    el.className = `toast ${type !== 'ok' ? type : ''}`.trim();
    el.innerHTML = `<span style="flex-shrink:0">${prefix}</span><span>${message}</span>`;
    container.appendChild(el);

    const dismiss = () => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(24px)';
      el.style.transition = 'opacity 200ms, transform 200ms';
      setTimeout(() => el.remove(), 220);
    };

    el.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
    return el;
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   5. CURSOR BLINK
   Create a blinking terminal cursor element programmatically.

   Usage:
     const cursor = new CursorBlink({ type: 'block' });
     document.getElementById('myLabel').appendChild(cursor.element);
     cursor.stop();  // freeze it
     cursor.start(); // resume
══════════════════════════════════════════════════════════════════════════════ */

class CursorBlink {
  /**
   * @param {'block'|'bar'|'underscore'} type
   */
  constructor({ type = 'block' } = {}) {
    this.element = document.createElement('span');
    this.element.className = 'cursor-blink';
    if (type === 'bar')        this.element.classList.add('cursor-bar');
    if (type === 'underscore') this.element.classList.add('cursor-underscore');
  }

  stop()  { this.element.style.animationPlayState = 'paused'; }
  start() { this.element.style.animationPlayState = 'running'; }
}


/* ══════════════════════════════════════════════════════════════════════════════
   6. SPINNER (ASCII text spinner)
   Cycles through braille/block frames on a given element.

   Usage:
     const spinner = new Spinner(document.getElementById('loadMsg'), 'LOADING ');
     spinner.start();
     spinner.stop('DONE');
══════════════════════════════════════════════════════════════════════════════ */

class Spinner {
  static FRAMES_BRAILLE = ['⠋','⠙','⠹','⠸','⠼','⠴','⠦','⠧','⠇','⠏'];
  static FRAMES_BLOCK   = ['▖','▘','▝','▗'];
  static FRAMES_LINES   = ['|','/','-','\\'];

  constructor(el, prefix = '', frames = Spinner.FRAMES_BRAILLE, interval = 80) {
    this.el       = el;
    this.prefix   = prefix;
    this.frames   = frames;
    this.interval = interval;
    this._i       = 0;
    this._timer   = null;
  }

  start() {
    this._timer = setInterval(() => {
      this.el.textContent = this.prefix + this.frames[this._i % this.frames.length];
      this._i++;
    }, this.interval);
  }

  stop(finalText = '') {
    clearInterval(this._timer);
    this._timer = null;
    if (finalText !== null) this.el.textContent = finalText;
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   7. MODAL MANAGER
   Opens and closes modal dialogs with keyboard (Escape) support.

   Usage:
     const modal = new ModalManager(document.getElementById('myModal'));
     modal.open();
     modal.close();
══════════════════════════════════════════════════════════════════════════════ */

class ModalManager {
  constructor(modalEl, backdropEl = null) {
    this.modal    = modalEl;
    this.backdrop = backdropEl;
    this._onKey   = (e) => { if (e.key === 'Escape') this.close(); };

    const closeBtn = modalEl.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    if (backdropEl) backdropEl.addEventListener('click', (e) => {
      if (e.target === backdropEl) this.close();
    });
  }

  open() {
    if (this.backdrop) this.backdrop.style.display = 'flex';
    else this.modal.style.display = 'block';
    document.addEventListener('keydown', this._onKey);
  }

  close() {
    if (this.backdrop) this.backdrop.style.display = 'none';
    else this.modal.style.display = 'none';
    document.removeEventListener('keydown', this._onKey);
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   8. PHOSPHOR REVEAL
   Animate a list of elements into view using the phosphor-on keyframe.
   Staggers each item for a cascade effect.

   Usage:
     PhosphorReveal.run('.card', { stagger: 80 });
══════════════════════════════════════════════════════════════════════════════ */

class PhosphorReveal {
  /**
   * @param {string|NodeList|Element[]} selector
   * @param {{ stagger: number, duration: number }} options
   */
  static run(selector, { stagger = 60, duration = 350 } = {}) {
    const els = typeof selector === 'string'
      ? document.querySelectorAll(selector)
      : selector;

    [...els].forEach((el, i) => {
      el.style.opacity = '0';
      setTimeout(() => {
        el.classList.add('phosphor-on');
        el.style.opacity = '';
        // remove class after animation so it doesn't replay
        setTimeout(() => el.classList.remove('phosphor-on'), duration + 100);
      }, i * stagger);
    });
  }
}


/* ══════════════════════════════════════════════════════════════════════════════
   9. MIDNIGHT COUNTDOWN
   Returns milliseconds until local midnight, useful for scheduling a refresh.

   Usage:
     const ms = msUntilMidnight();
     setTimeout(() => location.reload(), ms);
══════════════════════════════════════════════════════════════════════════════ */

function msUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return midnight - now;
}

/**
 * Schedule a callback to fire at the next local midnight.
 * Returns the timeout ID so you can cancel it.
 */
function atMidnight(callback) {
  const ms = msUntilMidnight();
  return setTimeout(callback, ms);
}


/* ══════════════════════════════════════════════════════════════════════════════
   10. DATE HELPERS
══════════════════════════════════════════════════════════════════════════════ */

/**
 * Returns today's date as YYYY-MM-DD in local time.
 */
function localDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Format a date string for display (e.g., "Apr 01, 2026").
 */
function formatDisplayDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[m - 1]} ${String(d).padStart(2, '0')}, ${y}`;
}

/**
 * Short date label for chart axes (e.g., "04-01").
 */
function shortDate(isoDate) {
  return isoDate.slice(5); // "MM-DD"
}


/* ══════════════════════════════════════════════════════════════════════════════
   EXPORTS (for module environments)
   If using as a plain <script>, all classes and functions are global.
══════════════════════════════════════════════════════════════════════════════ */

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    TabSystem,
    TypeSelector,
    TallyRenderer,
    Toast,
    CursorBlink,
    Spinner,
    ModalManager,
    PhosphorReveal,
    msUntilMidnight,
    atMidnight,
    localDateString,
    formatDisplayDate,
    shortDate,
  };
}
