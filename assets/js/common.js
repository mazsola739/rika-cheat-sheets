/* Rika cheat sheets · shared helpers, UI strings, illustration (window.Rika) */
(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /*
   * The site palette: the eight colors of the principles wheel (also as CSS variables in base.css).
   * main = the paint, tint = a very light wash, ink = dark enough for text, light = felt-tip highlight.
   */
  const COLORS = {
    orange: { main: '#ff8a1f', tint: '#fff0e2', ink: '#ab5200', light: '#ffc48f' },
    yellow: { main: '#ffc21a', tint: '#fff7e1', ink: '#8a6500', light: '#ffe08c' },
    green: { main: '#22c55e', tint: '#e2f7ea', ink: '#157b3b', light: '#90e2ae' },
    teal: { main: '#0fb8d4', tint: '#e0f6f9', ink: '#0a7688', light: '#87dcea' },
    blue: { main: '#2e8fff', tint: '#e4f0ff', ink: '#0066db', light: '#96c7ff' },
    indigo: { main: '#6a5cff', tint: '#eceaff', ink: '#5a4aff', light: '#b4aeff' },
    purple: { main: '#a855f7', tint: '#f4e9fe', ink: '#932cf5', light: '#d4aafb' },
    pink: { main: '#f03c8c', tint: '#fde6f0', ink: '#d01065', light: '#f89ec6' },
  };
  const COLOR_LIST = Object.values(COLORS);

  const RAINBOW = COLOR_LIST.map((col) => col.main);

  /* Highlight (c) + accent (a) pairs, e.g. the cheat sheet card colors. */
  const PALETTE = [COLORS.green, COLORS.orange, COLORS.yellow, COLORS.purple, COLORS.blue, COLORS.pink, COLORS.teal, COLORS.indigo]
    .map((col) => ({ c: col.light, a: col.ink }));

  /* ---------- DOM ---------- */

  function setAttrs(node, attrs) {
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === 'class') node.setAttribute('class', value);
      else if (key === 'style') node.style.cssText = value;
      else if (key === 'html') node.innerHTML = value;
      else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : value);
    }
  }

  function h(tag, attrs, ...children) {
    const node = document.createElement(tag);
    setAttrs(node, attrs);
    for (const child of children.flat(Infinity)) if (child != null && child !== false) node.append(child);
    return node;
  }

  function svg(tag, attrs, ...children) {
    const node = document.createElementNS(SVG_NS, tag);
    setAttrs(node, attrs);
    for (const child of children.flat(Infinity)) if (child != null && child !== false) node.append(child);
    return node;
  }

  /* ---------- storage (must also work in private mode) ---------- */

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* no storage available: stays in memory only */
      }
    },
  };

  /* ---------- UI strings ----------
   * Static text: data-i18n="key", attributes: data-i18n-attr="placeholder:key;aria-label:key2".
   * Each page adds its own strings with addStrings().
   */

  const STRINGS = {
    'nav.menu': 'Main menu',
    'nav.roadmap': 'Roadmap',
    'nav.sheets': 'Cheat sheets',
    'nav.snippets': 'Snippets',
    'nav.principles': 'Principles',
    'footer.tagline': 'Rika cheat sheets · the more you know, the more colorful it gets',
    'footer.motto': 'The more you know, the more colorful it gets.',
    'footer.portfolio': 'Portfolio',
    'footer.support': 'Sponsor me',
    'contact.title': 'Drop me a line',
    'contact.lead': 'A question, an idea or just a hello – my inbox isn’t picky.',
    'contact.name': 'Name',
    'contact.email': 'E-mail',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending…',
    'contact.ok': 'Thank you! Your message is on its way, I’ll write back soon.',
    'contact.fail': 'Sorry, the message couldn’t be sent. Please try again a bit later.',
    'contact.small': 'Your message reaches me through Web3Forms. I only use your name and e-mail address to reply.',
    'contact.close': 'Close',
    'copy': 'Copy',
    'copy.aria': 'Copy {label}',
    'copy.done': 'Copied to clipboard ✓',
    'code': 'Code',
  };

  function t(key, vars) {
    const text = STRINGS[key] ?? key;
    return vars ? text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? '')) : text;
  }

  function addStrings(dict) {
    Object.assign(STRINGS, dict);
  }

  function applyI18n(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-attr]').forEach((node) => {
      for (const pair of node.dataset.i18nAttr.split(';')) {
        const [attr, key] = pair.split(':').map((part) => part.trim());
        if (attr && key) node.setAttribute(attr, t(key));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => applyI18n());

  /* ---------- random, but always the same ---------- */

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let x = a;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let x = 2166136261;
    for (const ch of str) {
      x ^= ch.codePointAt(0);
      x = Math.imul(x, 16777619);
    }
    return x >>> 0;
  }

  /* ---------- paint splatter ----------
   * The dots get smaller and sparser further from the origin. Order matters:
   * the first ones are the "core", the later ones are the flying droplets, so if only
   * the first N are shown, the splatter grows from the inside out.
   */
  function splatterDots(count, seed, { ox = 112, oy = 170, reach = 602, flat = 0.5 } = {}) {
    const r = mulberry32(seed);
    const dots = [];
    for (let i = 0; i < count; i++) {
      const t01 = i / count;
      const dist = Math.pow(t01, 0.7) * reach * (0.55 + 0.45 * r());
      const spread = 0.5 + t01 * 1.1;
      const ang = (r() + r() - 1) * spread;
      const base = (1 - t01) * 34 + 2;
      dots.push({
        x: ox + Math.cos(ang) * dist,
        y: oy + Math.sin(ang) * dist * flat,
        r: Math.max(1.6, base * (0.35 + 0.65 * Math.pow(r(), 1.4))),
        c: RAINBOW[Math.floor(r() * RAINBOW.length)],
        o: 0.72 + 0.28 * r(),
      });
    }
    return dots;
  }

  /*
   * The home page brain image: a black-and-white layer at the bottom and a color layer on top,
   * which gets "painted in" from left to right once the image has loaded.
   */
  const ART_IMAGE = 'assets/img/brain.webp';
  const ART_SIZE = { width: 2172, height: 724 }; // the image's real size: so its space is reserved before it loads
  /*
   * "Color flashlight" on the image (home page only; switches on after the load-time sweep):
   *  - moving the mouse over the image slowly greys it out, staying colored only around the cursor,
   *  - on leaving, clicking or scrolling, the color slowly floods back from the cursor position,
   *  - it doesn't trigger on an accidental hover: it needs a short time over the image, and not while scrolling,
   *  - on touch, one tap: grey for a moment, then the color spreads out from there.
   * The circle's radius (--r) and position (--mx, --my) are CSS variables; base.css provides the transition.
   */
  const PEEK_HOVER_DELAY = 400; // ms: how long the pointer must stay over the image
  const PEEK_AFTER_SCROLL = 600; // ms: no trigger for this long after scrolling

  function enableColorPeek(host) {
    const color = host.querySelector('.art-color');
    let ready = false;
    let hoverSince = 0;
    let lastScroll = 0;
    let clickedOff = false;
    const setBig = () => host.style.setProperty('--r-big', `${Math.ceil(Math.hypot(host.clientWidth, host.clientHeight) * 1.15)}px`);
    const place = (event) => {
      const box = host.getBoundingClientRect();
      host.style.setProperty('--mx', `${Math.round(event.clientX - box.left)}px`);
      host.style.setProperty('--my', `${Math.round(event.clientY - box.top)}px`);
    };
    const start = () => {
      if (ready) return;
      ready = true;
      setBig();
      host.classList.add('peek-ready');
    };
    color.addEventListener('animationend', start, { once: true });
    setTimeout(start, 4200); // in case animationend never fires
    window.addEventListener('resize', () => ready && setBig());

    // on scroll the color comes back, and it doesn't restart for a while
    window.addEventListener('scroll', () => {
      lastScroll = performance.now();
      host.classList.remove('is-peek');
    }, { passive: true });

    host.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hoverSince = performance.now();
    });
    host.addEventListener('pointermove', (event) => {
      if (!ready || event.pointerType !== 'mouse') return;
      place(event);
      const now = performance.now();
      if (!clickedOff && !host.classList.contains('is-peek') && now - hoverSince > PEEK_HOVER_DELAY && now - lastScroll > PEEK_AFTER_SCROLL) {
        host.classList.add('is-peek');
      }
    });
    host.addEventListener('pointerleave', () => {
      host.classList.remove('is-peek');
      clickedOff = false;
    });
    host.addEventListener('click', (event) => {
      if (!ready) return;
      place(event);
      if (host.classList.contains('is-peek')) {
        host.classList.remove('is-peek'); // mouse click: the color spreads out from the cursor
        clickedOff = true; // and stays that way until the mouse leaves the image
        return;
      }
      // touch: grey around the tap right away, then the color spreads out from there
      host.classList.add('no-peek-anim', 'is-peek');
      void host.offsetWidth;
      host.classList.remove('no-peek-anim');
      requestAnimationFrame(() => requestAnimationFrame(() => host.classList.remove('is-peek')));
    });
  }

  function mountArt(host, { peek = false } = {}) {
    if (!host) return;
    host.classList.add('has-image', 'is-loading');
    const layer = (cls) => h('img', { class: `art-img ${cls}`, src: ART_IMAGE, alt: '', ...ART_SIZE });
    const gray = layer('art-gray');
    host.replaceChildren(gray, layer('art-color'));
    const ready = () => {
      host.classList.remove('is-loading');
      if (peek) enableColorPeek(host);
    };
    if (gray.complete && gray.naturalWidth) ready();
    else gray.addEventListener('load', ready, { once: true });
  }

  /* ---------- feedback, copying, downloading ---------- */

  let toastTimer;
  function toast(message) {
    let node = document.getElementById('toast');
    if (!node) {
      node = h('div', { id: 'toast', class: 'toast', role: 'status', 'aria-live': 'polite' });
      document.body.append(node);
    }
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = h('textarea', { style: 'position:fixed;top:0;left:0;opacity:0', 'aria-hidden': 'true' });
      area.value = text;
      document.body.append(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    toast(t('copy.done'));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = h('a', { href: url, download: filename, style: 'display:none' });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function isoDate(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function humanDate(date = new Date()) {
    return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(date);
  }

  /* ---------- code highlighting (small, dependency-free) ---------- */

  const JS_KEYWORDS = new Set(
    ('const let var function return if else for while do switch case break continue new class extends super this ' +
      'typeof instanceof in of try catch finally throw async await yield import export from default null undefined ' +
      'true false delete void').split(' '),
  );

  const TOKEN_RE =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(\b0x[\da-fA-F]+\b|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?)|([A-Za-z_$][\w$]*)|([\s\S])/g;

  const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function highlight(code, language = 'js') {
    if (language === 'text') return escapeHtml(code);
    if (language === 'sh') {
      return code
        .split('\n')
        .map((line) => {
          const hashAt = line.indexOf(' #');
          const [cmd, comment] = line.trimStart().startsWith('#') ? ['', line] : hashAt > -1 ? [line.slice(0, hashAt), line.slice(hashAt)] : [line, ''];
          const body = escapeHtml(cmd)
            .replace(/^(\s*)(git|npm|npx|node|cd|ls|mkdir)\b/, '$1<span class="tok-k">$2</span>')
            .replace(/(\s)(--?[\w-]+)/g, '$1<span class="tok-f">$2</span>')
            .replace(/(&quot;.*?&quot;)/g, '<span class="tok-s">$1</span>');
          return body + (comment ? `<span class="tok-c">${escapeHtml(comment)}</span>` : '');
        })
        .join('\n');
    }
    let out = '';
    let match;
    TOKEN_RE.lastIndex = 0;
    while ((match = TOKEN_RE.exec(code))) {
      const [token, comment, string, number, word] = match;
      if (comment) out += `<span class="tok-c">${escapeHtml(comment)}</span>`;
      else if (string) out += `<span class="tok-s">${escapeHtml(string)}</span>`;
      else if (number) out += `<span class="tok-n">${number}</span>`;
      else if (word) {
        if (language === 'js' && JS_KEYWORDS.has(word)) out += `<span class="tok-k">${word}</span>`;
        else if (/^\s*\(/.test(code.slice(TOKEN_RE.lastIndex))) out += `<span class="tok-f">${word}</span>`;
        else out += word;
      } else out += escapeHtml(token);
    }
    return out;
  }

  /** Code block with a copy button. */
  function codeBlock(code, { lang: language = 'js', label } = {}) {
    const name = label || t('code');
    return h('figure', { class: 'code' },
      label ? h('figcaption', { class: 'code-label' }, label) : null,
      h('button', { type: 'button', class: 'copy', 'aria-label': t('copy.aria', { label: name }), onclick: () => copyText(code) }, t('copy')),
      h('pre', {}, h('code', { html: highlight(code, language) })));
  }

  /** Pressing "/" jumps to the search box, Esc clears it. */
  function bindSearchShortcut(input) {
    document.addEventListener('keydown', (event) => {
      const active = document.activeElement;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(active?.tagName || '') || active?.isContentEditable;
      if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && input.value) {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }

  /* ---------- Contact me window ----------
   * The message is sent to me by email through Web3Forms (https://web3forms.com),
   * with the same key as Matchmaker and Rika Ipsum.
   */

  const CONTACT_KEY = '8674bf2a-c248-426a-aed4-379fa983cb34';
  let contactDialog = null;

  function buildContact() {
    const status = h('p', { class: 'contact-status', role: 'status' });
    const send = h('button', { type: 'submit', class: 'btn btn-primary contact-send', 'data-i18n': 'contact.send' }, t('contact.send'));
    const field = (key, input) => h('label', {}, h('span', { 'data-i18n': key }, t(key)), input);
    const form = h('form', {},
      field('contact.name', h('input', { name: 'name', required: true, maxlength: 100, autocomplete: 'name' })),
      field('contact.email', h('input', { name: 'email', type: 'email', required: true, maxlength: 200, autocomplete: 'email' })),
      field('contact.message', h('textarea', { name: 'message', required: true, maxlength: 5000 })),
      // invisible to people; spam bots tick it
      h('input', { class: 'botcheck', type: 'checkbox', name: 'botcheck', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' }),
      send,
      status,
      h('p', { class: 'contact-small', 'data-i18n': 'contact.small' }, t('contact.small')));

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const msg = Object.fromEntries(new FormData(form));
      msg.access_key = CONTACT_KEY;
      msg.subject = 'Rika cheat sheets: a message from ' + msg.name;
      msg.from_name = 'Rika cheat sheets contact form';
      send.disabled = true;
      send.textContent = t('contact.sending');
      status.textContent = '';
      const failed = () => { status.textContent = t('contact.fail'); };
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(msg),
      })
        .then((r) => r.json())
        .then((res) => {
          if (res.success) {
            form.reset();
            status.textContent = t('contact.ok');
          } else failed();
        })
        .catch(failed)
        .finally(() => { send.disabled = false; send.textContent = t('contact.send'); });
    });

    const dialog = h('dialog', { class: 'contact', 'aria-labelledby': 'contactTitle' },
      h('button', { type: 'button', class: 'contact-close', 'data-i18n-attr': 'aria-label:contact.close', 'aria-label': t('contact.close'), onclick: () => dialog.close() }, '×'),
      h('h2', { id: 'contactTitle', 'data-i18n': 'contact.title' }, t('contact.title')),
      h('p', { class: 'contact-lead', 'data-i18n': 'contact.lead' }, t('contact.lead')),
      form);
    // also closes when clicking the dark backdrop
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    document.body.append(dialog);
    return dialog;
  }

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-contact-open]')) return;
    contactDialog ||= buildContact();
    contactDialog.showModal();
  });

  /** For accent- and case-insensitive search. */
  const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  window.Rika = {
    RAINBOW,
    PALETTE,
    COLORS,
    COLOR_LIST,
    h,
    svg,
    store,
    t,
    addStrings,
    hashString,
    splatterDots,
    mountArt,
    toast,
    copyText,
    downloadBlob,
    isoDate,
    humanDate,
    highlight,
    codeBlock,
    bindSearchShortcut,
    normalize,
  };
})();
