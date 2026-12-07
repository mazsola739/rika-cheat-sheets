/*
 * Principles page. The layout is reminiscent of the refactoring.guru catalog, but the content is original:
 *  - on the left, a red sidebar with a tree menu (groups → principles), a drop-down menu on narrow screens,
 *  - #catalog: rainbow wheel + tiles with pictures for each group,
 *  - #<id>:    a principle's page: intent + poster meme, problem, solution, analogy,
 *              when to use it, pros/cons, related principles, previous/next.
 * Content: principles-data.js, pictures: principles-scenes.js
 */
(() => {
  'use strict';

  const { h, svg, t, addStrings, codeBlock } = window.Rika;
  const DATA = window.PRINCIPLES;
  const GROUP_KEYS = Object.keys(DATA.groups);
  // group by group, one after another (the wheel slices and the paging follow this order too)
  const ORDER = DATA.order || [];
  const rank = (card) => (ORDER.includes(card.id) ? ORDER.indexOf(card.id) : ORDER.length + DATA.cards.indexOf(card));
  const CARDS = [...DATA.cards].sort((a, b) => GROUP_KEYS.indexOf(a.group) - GROUP_KEYS.indexOf(b.group) || rank(a) - rank(b));
  const GUIDE = DATA.guide || {};
  const POSTERS = DATA.posters || {};
  const SCENES = window.PRINCIPLE_SCENES || { defs: '', draw: {} };
  const N = CARDS.length;

  addStrings({
    'pr.docTitle': 'Principles · Rika cheat sheets',
    'pr.desc': 'Clean-code principles (KISS, YAGNI, DRY, SOLID…) as a catalog, with original poster memes, code examples, pros and cons.',
    'pr.kicker': 'Clean code, in short',
    'pr.title': 'Principles',
    'pr.menu': 'Principles menu',
    'pr.catalog': 'Catalog',
    'pr.catalogTitle': 'The catalog of principles',
    'pr.wheelLine1': 'Clean code',
    'pr.wheelLine2': 'principles',
    'pr.wheelCount': '{n} principles',
    'pr.wheel': 'The principles wheel',
    'pr.crumbs': 'You are here',
    'pr.aka': 'Also known as:',
    'pr.intent': 'Intent',
    'pr.problem': 'Problem',
    'pr.solution': 'Solution',
    'pr.analogy': 'Real-world analogy',
    'pr.when': 'When to use it',
    'pr.proscons': 'Pros and cons',
    'pr.pros': 'Pros',
    'pr.cons': 'Cons',
    'pr.related': 'Relations with other principles',
    'pr.bad': 'Nope',
    'pr.good': 'Better',
    'pr.watch': 'Watch out:',
    'pr.prev': '← Previous',
    'pr.next': 'Next →',
    'pr.pager': 'Step through the principles',
    'pr.posterAlt': 'Poster: {title} – {caption}',
  });

  const layoutEl = document.getElementById('guru');
  const heroEl = document.getElementById('wheel-hero');
  const sideEl = document.getElementById('side');
  const sideBody = document.getElementById('side-body');
  const sideToggle = document.getElementById('side-toggle');
  const sideCurrent = document.getElementById('side-current');
  const mainEl = document.getElementById('guru-main');

  let active = -1; // index of the open principle (-1 = catalog)
  let lastVisited = -1; // the wheel highlights this slice
  let view = null; // 'catalog' or 'p:<index>' – so we don't redraw needlessly
  let wheelEl = null;


  // shared gradients for the poster pictures, once per document
  document.body.append(svg('svg', {
    class: 'ps-defs', width: '0', height: '0', 'aria-hidden': 'true', focusable: 'false', html: `<defs>${SCENES.defs}</defs>`,
  }));

  /* ---------- colors, helpers ---------- */

  /* each group has one color (8 color patches on the wheel), with slices alternating lighter/darker within the group */
  /* own color for each of the 8 groups: vivid main color, pale tint, dark (for text) */
  // the site palette (common.js): tangerine, yellow, green, turquoise, sky blue, indigo, purple, pink
  const PALETTE = window.Rika.COLOR_LIST;
  const PAL = Object.fromEntries(GROUP_KEYS.map((key, gi) => [key, PALETTE[gi % PALETTE.length]]));
  const palOf = (i) => PAL[CARDS[i].group];
  // mix of two hex colors (t = 0: a, t = 1: b)
  const mixHex = (a, b, t) => {
    const p = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
    const [x, y] = [p(a), p(b)];
    return `#${x.map((v, k) => Math.round(v + (y[k] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  };
  /* the slices in the group's color, alternating slightly lighter/darker */
  const sliceColor = (i) => mixHex(palOf(i).main, palOf(i).ink, i % 2 ? 0.18 : 0.04);
  const lightColor = (i) => mixHex(palOf(i).tint, palOf(i).main, i % 2 ? 0.28 : 0.12);
  /* group color (boxes, arrows, numbers): the main color one shade deeper, so it is readable on paper */
  const GROUP_COLORS = Object.fromEntries(GROUP_KEYS.map((key) => [key, mixHex(PAL[key].main, PAL[key].ink, 0.45)]));
  const indexOf = (id) => CARDS.findIndex((card) => card.id === id);
  const sideLabel = (card) => {
    const big = card.big;
    return big.length <= 2 ? `${big} · ${card.name.replace(/ Principle$/, '')}` : big;
  };

  const ICONS = {
    intent: 'M4 5h16v11h-9l-5 4v-4H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01',
    problem: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM9 10h.01M15 10h.01M8.5 16.5q3.5-3 7 0',
    solution: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM9 10h.01M15 10h.01M8.5 14q3.5 3.5 7 0',
    analogy: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z',
    when: 'M13 2 4 14h7l-1 8 9-12h-7z',
    proscons: 'M3 12.5l3.5 3.5L12 9M15 9l6 6M21 9l-6 6',
    related: 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4',
    catalog: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  };
  const icon = (name, cls = 'gicon') => svg('svg', { class: cls, viewBox: '0 0 24 24', 'aria-hidden': 'true' }, svg('path', { d: ICONS[name] }));

  const scene = (id, cls) => {
    const draw = SCENES.draw[id];
    return svg('svg', {
      class: cls,
      viewBox: '0 0 400 300',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      html: draw ? `${draw()}<rect width="400" height="300" fill="url(#ps-vig)"/>` : '',
    });
  };

  /* ---------- the wheel (catalog only), modeled on ByteByteGo-style infographics ---------- */

  const R = 262; // outer edge of the slices (the number badge sits on it)
  const BADGE = 32;
  const SHIFT = 12; // how far a slice pops out on hover // badge size, same shape as the numbers on the boxes
  const R1 = 134; // outer edge of the inner, darker ring
  const R0 = 86; // the white center
  const G = GROUP_KEYS.length;
  const STEP = 360 / G; // one slice = one category
  const f1 = (n) => n.toFixed(1);
  const polar = (r, deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [r * Math.cos(a), r * Math.sin(a)];
  };
  const sectorPath = (r0, r1, a0, a1) => {
    const [x0, y0] = polar(r1, a0);
    const [x1, y1] = polar(r1, a1);
    const [x2, y2] = polar(r0, a1);
    const [x3, y3] = polar(r0, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M${f1(x0)} ${f1(y0)}A${r1} ${r1} 0 ${large} 1 ${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}A${r0} ${r0} 0 ${large} 0 ${f1(x3)} ${f1(y3)}Z`;
  };

  /* per group: the first and last slice, the middle angle, and which side the explanatory box goes on */
  const GROUP_ARCS = Object.fromEntries(GROUP_KEYS.map((key, gi) => {
    const idx = CARDS.map((card, i) => (card.group === key ? i : -1)).filter((i) => i >= 0);
    const mid = (gi + 0.5) * STEP;
    return [key, { gi, idx, mid, side: mid <= 180 ? 'right' : 'left' }];
  }));

  /* the group name on the slice, curved: broken into two lines for a long name */
  const dialLines = (name) => {
    const m = name.match(/^(.+?(?:,| &))\s+(.+)$/);
    return m ? [m[1], m[2]] : [name];
  };

  // a light base color (the sunny yellow) is too pale under a white label
  const isLight = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 170;
  };

  // the category icons on the wheel's inner ring (24×24 line drawings)
  const GROUP_ICONS = {
    core: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
    debug: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.5 15.5 21 21',
    workflow: 'M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4',
    values: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    solid: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
    design: 'M4 20l4-1 11-11-3-3L5 16zM14 7l3 3',
    frontend: 'M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01',
    laws: 'M12 4v16M8 20h8M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z',
  };

  let linksEl = null;

  const isNarrow = () => (wheelEl ? wheelEl.getBoundingClientRect().width < 480 : false);

  function renderWheel() {
    if (!wheelEl) return;
    const narrow = isNarrow();
    const root = svg('svg', { viewBox: '-300 -300 600 600', role: 'group', 'aria-label': t('pr.wheel') });

    const activeGroup = lastVisited >= 0 ? CARDS[lastVisited].group : null;
    const focusKey = activeGroup || GROUP_KEYS[0];
    const slices = svg('g', { class: 'slices' });
    GROUP_KEYS.forEach((key, gi) => {
      const a0 = gi * STEP;
      const mid = a0 + STEP / 2;
      const [dx, dy] = polar(SHIFT, mid);
      const name = DATA.groups[key];
      const lines = dialLines(name);
      const longest = Math.max(...lines.map((l) => l.length));
      const size = Math.min(narrow ? 30 : 24, 132 / (longest * 0.55));
      const flip = mid > 90 && mid < 270; // would be upside down at the bottom: flip it
      const [bx, by] = polar(R, mid);
      slices.append(svg('a', {
        class: `slice${key === activeGroup ? ' is-active' : ''}`,
        href: `#group-${key}`,
        'data-group': key,
        'data-gi': String(gi),
        tabindex: key === focusKey ? '0' : '-1',
        'aria-label': `${gi + 1}. ${name}`,
      },
      svg('g', { class: 'slice-g', style: `--slice:url(#wg-out-${key});--inner:${PAL[key].tint};--g:${GROUP_COLORS[key]};--dx:${f1(dx)}px;--dy:${f1(dy)}px` },
        svg('path', { class: 's-out', d: sectorPath(R1, R, a0, a0 + STEP) }),
        svg('path', { class: 's-in', d: sectorPath(R0, R1, a0, a0 + STEP) }),
        svg('text', {
          transform: `rotate(${f1(mid - 90)}) translate(${(R1 + R) / 2 - 8} 0) rotate(${flip ? -90 : 90})`,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          'font-size': f1(size),
        }, lines.map((line, li) => svg('tspan', { x: 0, y: f1((li - (lines.length - 1) / 2) * size * 1.1) }, line))),
        // the ordinal on the slice's rim, in the same badge as next to the box
        svg('g', { class: 's-badge', transform: `translate(${f1(bx)} ${f1(by)})` },
          svg('rect', { x: -BADGE / 2, y: -BADGE / 2, width: BADGE, height: BADGE, rx: 7 }),
          svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 1 }, String(gi + 1))))));
    });

    // the category's small icon on the inner, light ring
    const icons = svg('g', { class: 'ring-icons', 'aria-hidden': 'true' },
      GROUP_KEYS.map((key) => {
        const [x, y] = polar((R0 + R1) / 2, GROUP_ARCS[key].mid);
        return svg('g', { class: 'ring-icon', 'data-group': key, transform: `translate(${f1(x)} ${f1(y)})`, style: `--g:${GROUP_COLORS[key]}` },
          svg('circle', { r: 17 }),
          svg('path', { class: 'ring-glyph', d: GROUP_ICONS[key] || GROUP_ICONS.core, transform: 'translate(-10.5 -10.5) scale(0.875)' }));
      }));

    // white center, with a title
    const center = svg('g', { class: 'center', 'aria-hidden': 'true' },
      svg('circle', { r: R0 - 3 }),
      svg('text', { class: 'center-title', y: -12, 'text-anchor': 'middle' }, t('pr.wheelLine1')),
      svg('text', { class: 'center-title', y: 10, 'text-anchor': 'middle' }, t('pr.wheelLine2')),
      svg('text', { class: 'center-count', y: 36, 'text-anchor': 'middle' }, t('pr.wheelCount', { n: N })));

    /*
     * One color family per category: the slice goes from its pure color to a slightly deeper one
     * at the rim, the inner ring is the pale tint of the same color, and the badge, icon, box and
     * arrow all share the same deep shade. Shape: ink-lined outline and offset shadow, like the
     * page's cards, and the number badge is the same rounded square as next to the boxes.
     */
    const stop = (offset, color) => svg('stop', { offset: String(offset), 'stop-color': color });
    const defs = svg('defs', {}, GROUP_KEYS.map((key) => {
      const { ink } = PAL[key];
      // every slice label is white, so a light color (the sunny yellow) is deepened to a mustard first
      const main = isLight(PAL[key].main) ? mixHex(PAL[key].main, ink, 0.3) : PAL[key].main;
      return svg('radialGradient', { id: `wg-out-${key}`, gradientUnits: 'userSpaceOnUse', cx: 0, cy: 0, r: R },
        stop((R1 / R).toFixed(3), mixHex(main, '#ffffff', 0.08)),
        stop(1, mixHex(main, ink, 0.22)));
    }));

    // the wheel's ink-lined outline and offset shadow (under the slices), like the cards'. The line sits
    // a little outside the slices: their paper-colored dividers reach 2 units past R, and when the line
    // sat right on that edge they covered half of it, so it looked thin and broken
    const frame = svg('g', { class: 'wheel-frame', 'aria-hidden': 'true' },
      svg('circle', { class: 'wf-shadow', r: R + 5, cx: 5, cy: 6 }),
      svg('circle', { class: 'wf-ring', r: R + 5 }));

    root.append(defs, frame, slices, icons, center);
    wheelEl.replaceChildren(root);
  }

  /*
   * Highlight on hover (over a slice or a name in a box): the principle's slice gets sharper,
   * the others fade, its group's arrow lights up and "flows" toward the slice, and the name is
   * highlighted in the box. This shows where a click will jump.
   */
  function setFocus(i, groupKey = null) {
    if (!heroEl || heroEl.hidden) return;
    heroEl.querySelectorAll('.is-focus').forEach((el) => el.classList.remove('is-focus'));
    const key = groupKey || (i >= 0 ? CARDS[i].group : null);
    heroEl.classList.toggle('has-focus', Boolean(key));
    if (!key) return;
    heroEl.querySelectorAll(`${i >= 0 ? `[data-index="${i}"], ` : ''}[data-group="${key}"]`).forEach((el) => el.classList.add('is-focus'));
  }

  /** Dashed guide lines from the numbered boxes to their group's slices (only when they are beside them). */
  function drawLinks() {
    if (!linksEl || !wheelEl) return;
    const block = linksEl.parentElement;
    const svgEl = wheelEl.querySelector('svg');
    const left = block.querySelector('.callouts-left');
    if (!svgEl || !left || left.getBoundingClientRect().right > svgEl.getBoundingClientRect().left) {
      linksEl.replaceChildren();
      return;
    }
    const b = block.getBoundingClientRect();
    const s = svgEl.getBoundingClientRect();
    const scale = s.width / 600;
    const cx = s.left + s.width / 2 - b.left;
    const cy = s.top + s.height / 2 - b.top;
    linksEl.setAttribute('viewBox', `0 0 ${f1(b.width)} ${f1(b.height)}`);
    linksEl.replaceChildren(...[...block.querySelectorAll('.callout')].flatMap((box) => {
      const arc = GROUP_ARCS[box.dataset.group];
      const color = GROUP_COLORS[box.dataset.group];
      // the line starts from the middle of the list box's side facing the wheel
      const rect = box.querySelector('.co-box').getBoundingClientRect();
      const isLeft = arc.side === 'left';
      const sx = (isLeft ? rect.right + 4 : rect.left - 4) - b.left;
      const sy = rect.top + rect.height / 2 - b.top;
      /*
       * The arrow points radially at the slice's number badge. Its tip stops short of the badge's
       * (square) edge, farther out by the amount the slice pops out on hover (SHIFT): so even the
       * popped-out slice doesn't cover it, and the tip always faces the badge's center.
       */
      const rad = ((arc.mid - 90) * Math.PI) / 180;
      const ox = Math.cos(rad);
      const oy = Math.sin(rad);
      const edge = (BADGE / 2 + 1.5) / Math.max(Math.abs(ox), Math.abs(oy));
      const tipR = (R + SHIFT + edge + 4) * scale;
      const tipX = cx + ox * tipR;
      const tipY = cy + oy * tipR;
      const ex = tipX + ox * 11; // the base of the arrowhead, where the line ends
      const ey = tipY + oy * 11;
      // the control points scale with the line's length: even short arrows run in a soft curve, without kinking
      const k = Math.min(Math.hypot(ex - sx, ey - sy) * 0.42, 90);
      const c1x = sx + (isLeft ? k : -k);
      const c2x = ex + ox * k;
      const c2y = ey + oy * k;
      const d = `M${f1(sx)} ${f1(sy)}C${f1(c1x)} ${f1(sy)} ${f1(c2x)} ${f1(c2y)} ${f1(ex)} ${f1(ey)}`;
      const arrow = `M${f1(tipX)} ${f1(tipY)}L${f1(ex - oy * 6.5)} ${f1(ey + ox * 6.5)}L${f1(ex + oy * 6.5)} ${f1(ey - ox * 6.5)}Z`;
      const group = box.dataset.group;
      return [
        svg('path', { class: 'wl-path', 'data-group': group, d, stroke: color }),
        svg('path', { class: 'wl-arrow', 'data-group': group, d: arrow, fill: color }),
      ];
    }));
  }

  let linksTimer;
  const scheduleLinks = () => {
    clearTimeout(linksTimer);
    linksTimer = setTimeout(drawLinks, 60);
  };

  /* ---------- top of the catalog: title, wheel, and the numbered group boxes around it ---------- */

  function callout(key) {
    const arc = GROUP_ARCS[key];
    // the boxes follow the wheel in an arc: those at mid height sit farther out, the top and bottom ones closer in
    const sin = Math.abs(Math.sin((arc.mid * Math.PI) / 180));
    const off = Math.max(0, (sin - 0.38) / 0.54);
    return h('section', { class: 'callout', 'data-group': key, style: `--g:${GROUP_COLORS[key]};--n:${arc.gi};--off:${off.toFixed(2)}` },
      h('header', { class: 'co-head' },
        h('span', { class: 'co-num', 'aria-hidden': 'true' }, String(arc.gi + 1)),
        h('h3', { class: 'co-title' }, h('a', { href: `#group-${key}` }, DATA.groups[key]))),
      h('ul', { class: `co-box${arc.idx.length > 6 ? ' is-long' : ''}` }, arc.idx.map((i) => h('li', {},
        h('a', { href: `#${CARDS[i].id}`, 'data-index': String(i) }, sideLabel(CARDS[i]))))));
  }

  function renderHero() {
    wheelEl = h('div', { class: 'wheel' });
    linksEl = svg('svg', { class: 'wheel-links', 'aria-hidden': 'true' });
    const side = (name) => GROUP_KEYS
      .filter((key) => GROUP_ARCS[key].side === name)
      .sort((a, b) => (name === 'right' ? GROUP_ARCS[a].mid - GROUP_ARCS[b].mid : GROUP_ARCS[b].mid - GROUP_ARCS[a].mid))
      .map(callout);
    heroEl.replaceChildren(
      // the title stays only for screen readers (and as a focus target), it doesn't need to be seen
      h('h2', { class: 'a-title sr-only', tabindex: '-1' }, t('pr.catalogTitle')),
      h('div', { class: 'wheel-block' },
        linksEl,
        h('div', { class: 'callouts callouts-left' }, side('left')),
        h('div', { class: 'wheel-box' }, wheelEl),
        h('div', { class: 'callouts callouts-right' }, side('right'))));
    heroEl.hidden = false;
    renderWheel();
    requestAnimationFrame(drawLinks);
  }

  function hideHero() {
    heroEl.hidden = true;
    heroEl.replaceChildren();
    wheelEl = null;
    linksEl = null;
  }

  /* ---------- sidebar ---------- */

  function renderSide() {
    sideBody.replaceChildren(
      h('p', { class: 'side-brand', 'aria-hidden': 'true' }, h('span', { class: 'hl' }, t('pr.title'))),
      h('ul', { class: 'side-tree' },
        h('li', {}, h('a', { class: 'side-link side-top', href: '#catalog', 'aria-current': active < 0 ? 'page' : null }, icon('catalog', 'side-icon'), t('pr.catalog'))),
        GROUP_KEYS.map((key) => h('li', { class: 'side-group', 'data-group': key, style: `--g:${GROUP_COLORS[key]}` },
          h('a', { class: 'side-link side-group-link', href: `#group-${key}` },
            h('span', { class: 'side-num', 'aria-hidden': 'true' }, String(GROUP_KEYS.indexOf(key) + 1)), DATA.groups[key]),
          h('ul', {}, CARDS.map((card, i) => (card.group === key
            ? h('li', {}, h('a', { class: 'side-link side-item', href: `#${card.id}`, 'aria-current': i === active ? 'page' : null }, sideLabel(card)))
            : null)))))));
    sideCurrent.textContent = active >= 0 ? CARDS[active].big : t('pr.catalog');
  }

  function setSideOpen(open) {
    sideEl.classList.toggle('is-open', open);
    sideToggle.setAttribute('aria-expanded', String(open));
  }

  /** The sidebar scrolls to an element within its own scroll area (the page doesn't move). */
  function scrollSideTo(el) {
    if (!el || sideEl.scrollHeight <= sideEl.clientHeight + 4) return;
    const sideBox = sideEl.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (box.top >= sideBox.top + 40 && box.bottom <= sideBox.bottom - 40) return; // already visible
    sideEl.scrollTo({ top: sideEl.scrollTop + box.top - sideBox.top - 48, behavior: 'smooth' });
  }

  /*
   * Scroll tracking in the catalog: the group you are at is highlighted in the sidebar,
   * and the sidebar scrolls to it. On a principle page it scrolls to the current principle.
   */
  let spyGroup;
  function markSideGroup(key) {
    if (key === spyGroup) return;
    spyGroup = key;
    sideBody.querySelectorAll('.side-group.is-current').forEach((el) => el.classList.remove('is-current'));
    const groupEl = key ? sideBody.querySelector(`.side-group[data-group="${key}"]`) : null;
    if (groupEl) groupEl.classList.add('is-current');
    sideCurrent.textContent = key ? DATA.groups[key] : t('pr.catalog');
    scrollSideTo(groupEl || sideBody.querySelector('.side-top'));
  }

  function spyScroll() {
    if (view !== 'catalog') return;
    const line = window.innerHeight * 0.35;
    const sections = [...mainEl.querySelectorAll('.cat-group')];
    let current = null;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section.id.replace(/^group-/, '');
    }
    // at the bottom of the page the last group doesn't reach the line, but then it is the current one anyway
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const last = sections[sections.length - 1];
    if (atBottom && last && last.getBoundingClientRect().top < window.innerHeight) current = last.id.replace(/^group-/, '');
    markSideGroup(current);
  }

  let spyFrame = 0;
  window.addEventListener('scroll', () => {
    if (spyFrame) return;
    spyFrame = requestAnimationFrame(() => {
      spyFrame = 0;
      spyScroll();
    });
  }, { passive: true });

  /* ---------- catalog ---------- */

  // picture cards, straight, with a strip in the group's color on top (the group sets --g)
  const tile = (card, i) => h('a', { class: 'tile', href: `#${card.id}`, style: `--a:${sliceColor(i)}` },
    h('span', { class: 'tile-art' }, scene(card.id, 'tile-pic')),
    h('span', { class: 'tile-big' }, card.big),
    h('span', { class: 'tile-name', lang: 'en' }, card.name));

  function renderCatalog() {
    renderHero();
    mainEl.replaceChildren(h('div', { class: 'cat-groups' }, GROUP_KEYS.map((key) => {
      const items = CARDS.map((card, i) => [card, i]).filter(([card]) => card.group === key);
      return h('section', { class: 'cat-group', id: `group-${key}`, style: `--g:${GROUP_COLORS[key]}` },
        h('h3', { class: 'cat-group-title' }, h('span', { class: 'co-num', 'aria-hidden': 'true' }, String(GROUP_ARCS[key].gi + 1)), DATA.groups[key],
          h('span', { class: 'cat-group-count' }, String(items.length))),
        DATA.groupInfo?.[key] ? h('p', { class: 'cat-group-desc' }, DATA.groupInfo[key]) : null,
        h('ul', { class: 'tiles' }, items.map(([card, i]) => h('li', {}, tile(card, i)))));
    })));
  }

  /* ---------- a principle's page ---------- */

  const smallFace = (mood) => svg('svg', { class: `face face-${mood}`, viewBox: '0 0 48 48', 'aria-hidden': 'true' },
    svg('circle', { cx: 24, cy: 24, r: 20 }),
    mood === 'nope'
      ? [svg('path', { d: 'M13 17l7 3.5-7 3.5M35 17l-7 3.5 7 3.5' }), svg('path', { d: 'M15 35q9-8 18 0' }), svg('path', { d: 'M11 12l7 2M37 12l-7 2' })]
      : [svg('path', { d: 'M13 21q3.5-6 7 0M28 21q3.5-6 7 0' }), svg('path', { d: 'M14 28q10 12 20 0z', class: 'mouth' })]);

  function posterBox(card, cls = 'poster') {
    const data = POSTERS[card.id];
    if (!data) return null;
    const title = data.title || card.big;
    const caption = data.caption;
    return h('div', { class: cls, role: 'img', 'aria-label': t('pr.posterAlt', { title, caption }) },
      h('div', { class: 'poster-frame' }, scene(card.id, 'poster-pic')),
      h('p', { class: `poster-title${title.length > 11 ? ' is-long' : ''}`, 'aria-hidden': 'true' }, title),
      h('p', { class: 'poster-cap', 'aria-hidden': 'true' }, caption));
  }

  const poster = (card) => {
    const box = posterBox(card);
    return box ? h('figure', { class: 'poster-fig' }, box) : null;
  };

  const section = (name, title, ...children) => h('section', { class: `a-sec a-${name}` },
    h('h3', { class: 'a-h' }, h('span', { class: 'a-icon' }, icon(name)), title), children);

  const list = (items, cls) => (items?.length ? h('ul', { class: cls }, items.map((item) => h('li', {}, item))) : null);

  const pagerLink = (card, dir) => h('a', { class: `pn-link pn-${dir < 0 ? 'prev' : 'next'}`, href: `#${card.id}` },
    h('small', {}, dir < 0 ? t('pr.prev') : t('pr.next')), h('strong', {}, card.big));

  function renderArticle(i) {
    const card = CARDS[i];
    const more = GUIDE[card.id] || {};
    const lang = card.lang || 'js';
    const big = card.big;
    const related = (more.related || []).map(([id, text]) => [indexOf(id), text]).filter(([j]) => j >= 0);

    mainEl.replaceChildren(h('article', { class: 'art', style: `--c:${lightColor(i)};--a:${sliceColor(i)}` },
      h('nav', { class: 'crumbs', 'aria-label': t('pr.crumbs') },
        h('a', { href: '#catalog' }, t('pr.title')), h('span', { 'aria-hidden': 'true' }, ' / '),
        h('a', { href: `#group-${card.group}` }, DATA.groups[card.group]), h('span', { 'aria-hidden': 'true' }, ' / '),
        h('span', { 'aria-current': 'page' }, big)),
      h('h2', { class: 'a-title', tabindex: '-1' }, h('span', { class: 'hl' }, big)),
      card.name !== big ? h('p', { class: 'aka' }, h('strong', {}, t('pr.aka')), ' ', h('span', { lang: 'en' }, card.name)) : null,

      section('intent', t('pr.intent'), h('p', { class: 'intent' }, card.summary), poster(card)),
      section('problem', t('pr.problem'),
        more.problem ? h('p', {}, more.problem) : null,
        h('div', { class: 'prow prow-bad' }, smallFace('nope'), codeBlock(card.bad, { lang, label: `✗ ${t('pr.bad')}` }))),
      section('solution', t('pr.solution'),
        h('p', {}, card.why),
        h('div', { class: 'prow prow-good' }, smallFace('yep'), codeBlock(card.good, { lang, label: `✓ ${t('pr.good')}` }))),
      more.analogy ? section('analogy', t('pr.analogy'), h('p', { class: 'analogy' }, more.analogy)) : null,
      section('when', t('pr.when'), list(more.when, 'when'), h('p', { class: 'watch' }, h('strong', {}, t('pr.watch')), ' ', card.watch)),
      more.pros || more.cons
        ? section('proscons', t('pr.proscons'), h('div', { class: 'pc' },
          h('div', { class: 'pc-col pros' }, h('h4', {}, t('pr.pros')), list(more.pros, 'pc-list')),
          h('div', { class: 'pc-col cons' }, h('h4', {}, t('pr.cons')), list(more.cons, 'pc-list'))))
        : null,
      related.length
        ? section('related', t('pr.related'), h('ul', { class: 'rel' }, related.map(([j, text]) => h('li', {},
          h('a', { class: 'rel-link', href: `#${CARDS[j].id}` }, sideLabel(CARDS[j])), ': ', text))))
        : null,
      h('nav', { class: 'pn', 'aria-label': t('pr.pager') }, pagerLink(CARDS[(i - 1 + N) % N], -1), pagerLink(CARDS[(i + 1) % N], 1))));
    hideHero();
  }

  /* ---------- routing: the #part of the address decides what we show ---------- */

  function route({ navigated = false, force = false } = {}) {
    const hash = decodeURIComponent(location.hash.slice(1));
    const i = indexOf(hash);
    const next = i >= 0 ? `p:${i}` : 'catalog';
    active = i;
    if (i >= 0) lastVisited = i;

    if (force || next !== view) {
      view = next;
      if (i >= 0) renderArticle(i);
      else renderCatalog();
      mainEl.classList.remove('swap');
      void mainEl.offsetWidth; // restarts the slide-in animation
      mainEl.classList.add('swap');
    }
    document.title = i >= 0 ? `${CARDS[i].big} · ${t('pr.docTitle')}` : t('pr.docTitle');
    renderSide();
    setSideOpen(false);
    spyGroup = undefined;

    if (hash.startsWith('group-')) {
      document.getElementById(hash)?.scrollIntoView({ block: 'start' });
    } else if (navigated) {
      const top = i >= 0 ? layoutEl : heroEl;
      if (top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
      top.querySelector('.a-title')?.focus({ preventScroll: true });
    }
    // the sidebar should follow: the group in the catalog, the principle itself on a principle page
    if (i >= 0) scrollSideTo(sideBody.querySelector('.side-item[aria-current="page"]'));
    else requestAnimationFrame(spyScroll);
  }

  /* ---------- events ---------- */

  window.addEventListener('hashchange', () => route({ navigated: true }));

  // clicking the same link fires no hashchange: scroll and close the menu in that case too
  layoutEl.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.getAttribute('href') === location.hash || (link.getAttribute('href') === '#catalog' && !location.hash)) {
      event.preventDefault();
      route({ navigated: true });
    }
  });

  sideToggle.addEventListener('click', () => setSideOpen(!sideEl.classList.contains('is-open')));

  heroEl.addEventListener('keydown', (event) => {
    const slice = event.target.closest('.slice');
    if (!slice) return;
    const gi = Number(slice.dataset.gi);
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (gi + 1) % G;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (gi - 1 + G) % G;
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      location.hash = `group-${GROUP_KEYS[gi]}`;
      return;
    }
    if (next === null) return;
    event.preventDefault();
    const target = wheelEl?.querySelector(`.slice[data-gi="${next}"]`);
    if (!target) return;
    wheelEl.querySelectorAll('.slice').forEach((el) => el.setAttribute('tabindex', '-1'));
    target.setAttribute('tabindex', '0');
    target.focus();
  });

  // over a slice or a name in the boxes: highlight on the slice, the arrow and the list
  const focusTarget = (node) => node?.closest?.('[data-index], .slice');
  // over a name the principle lights up, over a slice the whole category does
  const focusOn = (el) => {
    if (!el) setFocus(-1);
    else if (el.dataset.index) setFocus(Number(el.dataset.index));
    else setFocus(-1, el.dataset.group);
  };
  heroEl.addEventListener('mouseover', (event) => {
    const target = focusTarget(event.target);
    if (target) focusOn(target);
  });
  heroEl.addEventListener('mouseout', (event) => {
    if (!focusTarget(event.target) || focusTarget(event.relatedTarget)) return;
    const focused = focusTarget(document.activeElement);
    focusOn(focused && heroEl.contains(focused) ? focused : null);
  });
  heroEl.addEventListener('focusin', (event) => {
    focusOn(focusTarget(event.target));
  });
  heroEl.addEventListener('focusout', (event) => {
    if (!focusTarget(event.relatedTarget)) setFocus(-1);
  });

  let lastNarrow = null;
  window.addEventListener('resize', () => {
    const narrow = isNarrow();
    if (wheelEl && narrow !== lastNarrow) {
      lastNarrow = narrow;
      renderWheel();
    }
    scheduleLinks();
  });
  document.fonts?.ready.then(scheduleLinks);

  route();
  lastNarrow = isNarrow();
})();
