/*
 * Cheat sheet content (English).
 *
 * One row: [code, explanation]  — the explanation is a plain English string.
 * Use \n for multi-line code.
 * level: 'beginner' | 'intermediate' | 'advanced'
 * lang: the code highlighting language ('css' | 'js' | 'sh')
 * icon: small symbol next to the tab (e.g. '≡', '∑', '⚠')
 * playground: clickable poster above the list (optional):
 *   'flexbox' | 'grid' (layout) or 'colors' | 'gradient' | 'shadow' | 'border' | 'button' (generator)
 * The list (sections) is always shown in blueprint style.
 */
window.CHEATSHEETS = [
  {
    id: 'flexbox',
    title: 'Flexbox',
    icon: '⇄',
    level: 'beginner',
    lang: 'css',
    tags: ['css', 'layout'],
    playground: 'flexbox',
    intro: 'One-dimensional layout: lines items up in a row or a column and shares the space between them.',
    sections: [
      {
        title: 'On the container',
        items: [
          ['display: flex;', 'turns flex on, children line up in a row'],
          ['flex-direction: column;', 'main axis direction: row, column, row-reverse, column-reverse'],
          ['flex-wrap: wrap;', 'wraps onto new lines when items do not fit'],
          ['flex-flow: row wrap;', 'direction + wrap in one'],
          ['gap: 1rem;', 'space between items, instead of margins'],
        ],
      },
      {
        title: 'Alignment',
        items: [
          ['justify-content: space-between;', 'along the main axis: flex-start, center, space-between, space-around, space-evenly'],
          ['align-items: center;', 'along the cross axis: stretch (default), flex-start, center, baseline'],
          ['align-content: space-between;', 'distributes the lines when there are several'],
          ['place-content: center;', 'shorthand for align-content + justify-content'],
        ],
      },
      {
        title: 'On the items',
        items: [
          ['flex-grow: 1;', 'how much of the free space it takes'],
          ['flex-shrink: 0;', '0 = never shrinks'],
          ['flex-basis: 200px;', 'starting size on the main axis'],
          ['flex: 1;', 'shorthand: grow 1, shrink 1, basis 0'],
          ['align-self: flex-end;', 'alignment for a single item'],
          ['order: -1;', 'visual order (the DOM stays the same!)'],
        ],
      },
      {
        title: 'Common patterns',
        items: [
          ['.center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}', 'perfect centering'],
          ['.nav {\n  display: flex;\n  justify-content: space-between;\n}', 'logo on the left, menu on the right'],
          ['.push { margin-left: auto; }', 'pushes one item to the end'],
          ['.cols > * { flex: 1; }', 'equal-width columns'],
          ['body {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\nmain { flex: 1; }', 'the footer stays at the bottom (sticky footer)'],
        ],
      },
    ],
  },
  {
    id: 'grid',
    title: 'CSS Grid',
    icon: '▦',
    level: 'intermediate',
    lang: 'css',
    tags: ['css', 'layout'],
    playground: 'grid',
    intro: 'Two-dimensional layout: rows and columns at the same time. Great for page skeletons and card grids.',
    sections: [
      {
        title: 'Defining the grid',
        items: [
          ['display: grid;', 'turns grid on'],
          ['grid-template-columns: 200px 1fr 1fr;', 'columns; fr is a share of the free space'],
          ['grid-template-columns: repeat(3, 1fr);', '3 equal columns'],
          ['grid-template-rows: auto 1fr auto;', 'row heights'],
          ['gap: 16px 24px;', 'row gap and column gap'],
        ],
      },
      {
        title: 'Responsive',
        items: [
          ['grid-template-columns:\n  repeat(auto-fit, minmax(240px, 1fr));', 'as many columns as fit, no media query needed'],
          ['minmax(200px, 1fr)', 'at least 200px, at most 1fr'],
          ['auto-fill / auto-fit', 'auto-fill keeps empty tracks, auto-fit collapses them'],
          ['grid-auto-rows: 120px;', 'height of implicitly created rows'],
        ],
      },
      {
        title: 'Placing items',
        items: [
          ['grid-column: 1 / 3;', 'from line 1 to line 3 (2 columns)'],
          ['grid-column: span 2;', 'spans 2 columns'],
          ['grid-column: 1 / -1;', 'full width'],
          ['grid-row: 2 / 4;', 'the same for rows'],
          ['justify-self: end;\nalign-self: center;', 'aligns one item inside its cell'],
        ],
      },
      {
        title: 'Template areas',
        items: [
          ['.page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    "head head"\n    "side main"\n    "foot foot";\n}', 'you basically draw the layout'],
          ['header { grid-area: head; }', 'assigns an element to an area'],
          ['"side ."', 'a dot means an empty cell'],
        ],
      },
      {
        title: 'Alignment',
        items: [
          ['place-items: center;', 'centers the content of every cell'],
          ['justify-items: start;', 'horizontal alignment inside the cells'],
          ['justify-content: center;', 'aligns the whole grid inside its container'],
        ],
      },
    ],
  },
  {
    id: 'css-selectors',
    title: 'CSS selectors & box model',
    icon: '#',
    level: 'beginner',
    lang: 'css',
    tags: ['css'],
    intro: 'How to target exactly the element you want, who wins when two rules clash, and what a box is made of.',
    sections: [
      {
        title: 'Basic selectors',
        items: [
          ['p { }', 'element'],
          ['.card { }', 'class'],
          ['#main { }', 'id (rarely needed for styling)'],
          ['[href^="https"] { }', 'attribute that starts with'],
          ['* { }', 'everything'],
        ],
      },
      {
        title: 'Combinators',
        items: [
          ['nav a { }', 'descendant, at any depth'],
          ['ul > li { }', 'direct child'],
          ['h2 + p { }', 'the very next sibling'],
          ['h2 ~ p { }', 'all following siblings'],
        ],
      },
      {
        title: 'Pseudo-classes',
        items: [
          ['a:hover { }', 'mouse over it'],
          ['button:focus-visible { }', 'keyboard focus'],
          ['li:nth-child(2n) { }', 'every second one'],
          ['li:first-child { }', 'the first one (last-child: the last)'],
          [':not(.active) { }', 'anything that is NOT this'],
          ['.card:has(img) { }', 'a parent that contains an img'],
        ],
      },
      {
        title: 'Pseudo-elements',
        items: [
          ['.tag::before { content: "#"; }', 'content before the element'],
          ['.link::after { content: "→"; }', 'content after the element'],
          ['input::placeholder { }', 'the placeholder text'],
          ['::selection { }', 'selected text'],
        ],
      },
      {
        title: 'Specificity',
        items: [
          ['p  →  0-0-1', 'element, pseudo-element'],
          ['.btn:hover  →  0-2-0', 'class, pseudo-class, attribute'],
          ['#nav  →  1-0-0', 'id'],
          ['style="" / !important', 'beats everything – better avoid it'],
        ],
      },
      {
        title: 'Box model',
        items: [
          ['*, *::before, *::after {\n  box-sizing: border-box;\n}', 'width includes padding and border'],
          ['margin: 0 auto;', 'centers a block horizontally'],
          ['padding: 8px 16px;', 'top/bottom 8, left/right 16'],
          ['margin-block: 1rem;\npadding-inline: 2rem;', 'logical properties, writing-direction aware'],
        ],
      },
    ],
  },
  {
    id: 'css-colors',
    title: 'Colors & background',
    icon: '▧',
    level: 'beginner',
    lang: 'css',
    tags: ['css', 'generator', 'color'],
    playground: 'colors',
    intro: 'A color picker in every format (hex, rgb, hsl), and background patterns drawn with one line of CSS.',
    sections: [
      {
        title: 'Color formats',
        items: [
          ['color: #7048e8;', 'hex: red-green-blue 00–ff'],
          ['color: #7048e880;', 'hex with alpha (the last two digits)'],
          ['color: rgb(112 72 232 / 50%);', 'rgb, alpha after the slash'],
          ['color: hsl(255 78% 60%);', 'hsl: hue, saturation, lightness – easy to tweak'],
          ['color: oklch(60% 0.2 285);', 'a modern space with even lightness'],
          ['color: color-mix(in srgb, var(--c) 40%, white);', 'mix two colors'],
          ['color: currentColor;', 'the current text color (for icons, borders)'],
        ],
      },
      {
        title: 'Background',
        items: [
          ['background-color: #fffdf8;', 'background color'],
          ['background-image: url("hero.webp");', 'background image (or a gradient)'],
          ['background-size: cover;', 'cover = fills it, contain = fits inside; or a size: 40px 40px'],
          ['background-position: center top;', 'where the image sits'],
          ['background-repeat: no-repeat;', 'tiling: repeat, repeat-x, no-repeat, space'],
          ['background: #000 url("a.png") center / cover no-repeat;', 'the shorthand, in one line'],
          ['background-attachment: fixed;', 'the background does not scroll with the page'],
        ],
      },
    ],
  },
  {
    id: 'css-gradient',
    title: 'Gradients',
    icon: '◐',
    level: 'beginner',
    lang: 'css',
    tags: ['css', 'generator', 'gradient'],
    playground: 'gradient',
    intro: 'Linear, radial and conic gradients – no image needed, sharp at any size.',
    sections: [
      {
        title: 'Types',
        items: [
          ['background: linear-gradient(135deg, #ff6b6b, #4dabf7);', 'in a straight line; an angle or to right / to bottom'],
          ['background: radial-gradient(circle, #ffd43b, #e8590c);', 'from the center outwards (circle or ellipse)'],
          ['background: conic-gradient(from 90deg, red, yellow, lime, red);', 'around a point – handy for pie charts'],
        ],
      },
      {
        title: 'Color stops',
        items: [
          ['linear-gradient(90deg, #f00 0%, #f00 50%, #00f 50%)', 'hard edge: two colors at the same point'],
          ['linear-gradient(#e64980 30%, #7048e8)', 'stop position in percent'],
          ['repeating-linear-gradient(45deg, #000 0 10px, #fff 10px 20px)', 'repeating stripes'],
        ],
      },
      {
        title: 'Tricks',
        items: [
          ['background:\n  linear-gradient(rgb(0 0 0 / 0.5), transparent),\n  url("photo.webp") center / cover;', 'a darkening layer over an image so text stays readable'],
          ['.title {\n  background: linear-gradient(90deg, #f06, #48f);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}', 'gradient text'],
          ['border-image: linear-gradient(#f06, #48f) 1;', 'a gradient border'],
        ],
      },
    ],
  },
  {
    id: 'css-shadow',
    title: 'Shadows',
    icon: '❏',
    level: 'beginner',
    lang: 'css',
    tags: ['css', 'generator', 'shadow'],
    playground: 'shadow',
    intro: 'box-shadow, text-shadow and drop-shadow: depth, emphasis and glow with a few numbers.',
    sections: [
      {
        title: 'box-shadow',
        items: [
          ['box-shadow: 4px 6px 12px 0 rgb(0 0 0 / 0.25);', 'x, y, blur, spread, color'],
          ['box-shadow: inset 0 2px 6px rgb(0 0 0 / 0.3);', 'inner shadow (pressed look)'],
          ['box-shadow: 4px 4px 0 #2b2a28;', 'a sharp, unblurred “drawn” shadow'],
          ['box-shadow: 0 1px 2px #0002, 0 8px 24px #0003;', 'several layers with commas – looks more natural'],
          ['box-shadow: 0 0 0 3px #4dabf7;', 'instead of a border: it does not shift the layout'],
        ],
      },
      {
        title: 'Text & images',
        items: [
          ['text-shadow: 0 2px 4px rgb(0 0 0 / 0.4);', 'text shadow (no spread)'],
          ['text-shadow: 0 0 8px #74c0fc, 0 0 16px #74c0fc;', 'neon glow'],
          ['filter: drop-shadow(0 6px 8px rgb(0 0 0 / 0.3));', 'follows the real shape of the image (PNG, SVG)'],
        ],
      },
    ],
  },
  {
    id: 'css-border',
    title: 'Border & radius',
    icon: '▢',
    level: 'beginner',
    lang: 'css',
    tags: ['css', 'generator', 'border'],
    playground: 'border',
    intro: 'Borders, corners and outlines – the focus outline matters for accessibility too.',
    sections: [
      {
        title: 'border',
        items: [
          ['border: 2px solid #1c7ed6;', 'width, style, color'],
          ['border-style: dashed;', 'solid, dashed, dotted, double, groove, ridge'],
          ['border-bottom: 3px solid currentColor;', 'one side only'],
          ['box-sizing: border-box;', 'the border stays inside the given size'],
        ],
      },
      {
        title: 'border-radius',
        items: [
          ['border-radius: 12px;', 'all four corners'],
          ['border-radius: 16px 4px 16px 4px;', 'in order: top left, top right, bottom right, bottom left'],
          ['border-radius: 50%;', 'a circle (from a square) or an ellipse'],
          ['border-radius: 999px;', 'pill-shaped button'],
          ['border-radius: 30% 70% 60% 40% / 40% 30% 70% 60%;', 'an organic “blob” shape'],
        ],
      },
      {
        title: 'outline',
        items: [
          ['outline: 3px solid #4dabf7;\noutline-offset: 3px;', 'takes no space and can sit away from the element'],
          [':focus-visible {\n  outline: 3px solid #4dabf7;\n}', 'shows keyboard focus – don’t remove it!'],
        ],
      },
    ],
  },
  {
    id: 'css-button',
    title: 'Button generator',
    icon: '◉',
    level: 'intermediate',
    lang: 'css',
    tags: ['css', 'generator', 'button'],
    playground: 'button',
    intro: 'Build your own button: color, size, corners, border, shadow and hover – copy the CSS in one go.',
    sections: [
      {
        title: 'Basics',
        items: [
          ['<button type="button" class="btn">Save</button>', 'a real <button> – not a div'],
          ['.btn {\n  padding: 10px 22px;\n  font: inherit;\n  cursor: pointer;\n}', 'padding, inherited font, pointer cursor'],
          ['.btn { min-height: 44px; }', 'at least 44px tall on touch screens'],
        ],
      },
      {
        title: 'States',
        items: [
          ['.btn:hover { transform: translateY(-2px); }', 'mouse over it'],
          ['.btn:active { transform: translateY(1px); }', 'pressed'],
          ['.btn:focus-visible { outline: 3px solid #4dabf7; }', 'keyboard focus'],
          ['.btn:disabled { opacity: 0.5; cursor: not-allowed; }', 'disabled'],
          ['.btn { transition: transform 0.15s, box-shadow 0.15s; }', 'a smooth change between states'],
        ],
      },
    ],
  },
  {
    id: 'js-basics',
    title: 'JS basics',
    icon: 'x',
    level: 'beginner',
    lang: 'js',
    tags: ['js', 'basics'],
    intro: 'Variables, data types, conditions and loops – what every JavaScript program is built from.',
    sections: [
      {
        title: 'Variables',
        items: [
          ['const name = "Rika";', 'cannot be reassigned – make this your default'],
          ['let count = 0;\ncount += 1;', 'when the value will change'],
          ['var old = true;', 'the old way, function-scoped – better avoid it'],
          ['const { title, year } = movie;', 'destructuring: pull fields out of an object'],
          ['const [first, ...rest] = list;', 'the first item of an array and the rest'],
        ],
      },
      {
        title: 'Data types',
        items: [
          ['typeof "hi"      // "string"\ntypeof 42        // "number"\ntypeof true      // "boolean"\ntypeof undefined // "undefined"', 'primitive types and typeof'],
          ['typeof null      // "object" (an old bug)\nArray.isArray([]) // true', 'null and arrays are tricky – use Array.isArray'],
          ['10n + 5n         // 15n (BigInt)\nSymbol("id")     // unique key', 'rarer types: BigInt, Symbol'],
          ['Number("42")  String(42)  Boolean(0)', 'explicit conversion between types'],
          ['0, "", null, undefined, NaN, false', 'the falsy values – everything else counts as true'],
        ],
      },
      {
        title: 'Conditions',
        items: [
          ['if (age >= 18) {\n  enter();\n} else if (age >= 14) {\n  askParent();\n} else {\n  stop();\n}', 'if / else if / else'],
          ['const label = isOpen ? "Close" : "Open";', 'ternary: a short if that returns a value'],
          ['switch (status) {\n  case "ok": show(); break;\n  case "error": warn(); break;\n  default: wait();\n}', 'many equality checks on one value'],
          ['a === b   a !== b', 'always use strict comparison (instead of ==)'],
          ['const name = user?.profile?.name ?? "Guest";', '?. safe access, ?? default for null/undefined'],
        ],
      },
      {
        title: 'Loops',
        items: [
          ['for (let i = 0; i < 3; i++) {\n  console.log(i);\n}', 'the classic counting loop'],
          ['for (const item of items) { … }', 'over the items of an array (or string, Map, Set)'],
          ['for (const key in obj) { … }', 'over the keys of an object – not for arrays'],
          ['while (queue.length) {\n  handle(queue.shift());\n}', 'while the condition is true'],
          ['do { roll(); } while (dice !== 6);', 'runs at least once'],
          ['break;    continue;', 'leave the loop / skip to the next round'],
        ],
      },
    ],
  },
  {
    id: 'js-strings',
    title: 'Strings',
    icon: '“”',
    level: 'beginner',
    lang: 'js',
    tags: ['js', 'string'],
    intro: 'Create, search, cut and transform text. Strings never change: every method returns a new one.',
    sections: [
      {
        title: 'Creating',
        items: [
          ['const hello = `Szia, ${name}!`;', 'template literal: a variable inside the text'],
          ['const poem = `first line\nsecond line`;', 'multi-line text with backticks'],
          ['"abc".length       // 3\n"abc"[0]           // "a"\n"abc".at(-1)       // "c"', 'length and a single character'],
        ],
      },
      {
        title: 'Searching',
        items: [
          ['"frontend".includes("end")    // true', 'does it contain it'],
          ['"photo.png".endsWith(".png")   // true', 'ends with / starts with (startsWith)'],
          ['"banana".indexOf("an")         // 1\n"banana".lastIndexOf("an")     // 3', 'where it is (-1 if missing)'],
        ],
      },
      {
        title: 'Cutting & splitting',
        items: [
          ['"JavaScript".slice(0, 4)   // "Java"\n"JavaScript".slice(-6)     // "Script"', 'cut out a part (negative index counts from the end)'],
          ['"a,b,c".split(",")          // ["a", "b", "c"]', 'split into an array'],
          ['["a", "b"].join(" + ")      // "a + b"', 'and back into text'],
        ],
      },
      {
        title: 'Transforming',
        items: [
          ['"  hi  ".trim()             // "hi"', 'remove spaces from both ends (trimStart, trimEnd)'],
          ['"rika".toUpperCase()        // "RIKA"', 'upper case / lower case (toLowerCase)'],
          ['"a-b-c".replaceAll("-", "/")  // "a/b/c"', 'replace – replace() only swaps the first one'],
          ['"7".padStart(3, "0")        // "007"', 'pad to a given length (padEnd)'],
          ['"ha".repeat(3)              // "hahaha"', 'repeat'],
          ['"é".localeCompare("f", "fr")', 'language-aware comparison for sorting'],
        ],
      },
    ],
  },
  {
    id: 'js-numbers',
    title: 'Numbers, Math & dates',
    icon: '∑',
    level: 'beginner',
    lang: 'js',
    tags: ['js', 'number', 'date'],
    intro: 'Converting and formatting numbers, the Math object, and dates – everyone struggles with them once.',
    sections: [
      {
        title: 'Numbers',
        items: [
          ['Number("3.5")       // 3.5\nparseInt("42px")    // 42', 'text to number (parseInt stops at the first non-digit)'],
          ['(3.14159).toFixed(2)   // "3.14"', 'to a fixed number of decimals, as text'],
          ['Number.isNaN(x)   Number.isInteger(x)', 'checks: is it NaN, is it an integer'],
          ['(1234567.891).toLocaleString("en-US")  // "1,234,567.891"', 'local formatting with thousand separators'],
          ['0.1 + 0.2 === 0.3   // false!', 'floating point imprecision – count money in whole cents'],
        ],
      },
      {
        title: 'Math',
        items: [
          ['Math.round(2.5)   // 3\nMath.floor(2.9)   // 2\nMath.ceil(2.1)    // 3', 'rounding: nearest, down, up'],
          ['Math.max(...nums)   Math.min(...nums)', 'largest / smallest (spread an array)'],
          ['Math.floor(Math.random() * 6) + 1', 'a random integer from 1 to 6'],
          ['Math.abs(-4)  Math.sqrt(16)  2 ** 10', 'absolute value, square root, power'],
          ['Math.min(Math.max(x, 0), 100)', 'clamp a value between 0 and 100'],
        ],
      },
      {
        title: 'Dates',
        items: [
          ['const now = new Date();\nconst d = new Date(2026, 0, 31); // January = 0!', 'now, or a given day – months count from 0'],
          ['d.getFullYear()  d.getMonth()  d.getDate()  d.getDay()', 'year, month (0–11), day, weekday (0 = Sunday)'],
          ['d.toISOString()   // "2026-01-30T23:00:00.000Z"', 'standard format (in UTC!)'],
          ['d.toLocaleDateString("en-US", { dateStyle: "long" })', 'human format: “January 31, 2026” with en-US'],
          ['const days = (b - a) / 86_400_000;', 'difference of two dates in days (it counts in ms)'],
          ['Date.now()', 'milliseconds since 1970 – good for timing'],
        ],
      },
    ],
  },
  {
    id: 'js-arrays',
    title: 'JS array methods',
    icon: '≡',
    level: 'beginner',
    lang: 'js',
    tags: ['javascript'],
    intro: 'The most used array methods in one place. Watch which ones return a new array and which ones change the original.',
    sections: [
      {
        title: 'Loop & transform',
        items: [
          ['arr.forEach(x => console.log(x));', 'loops over it, returns nothing'],
          ['arr.map(x => x * 2);', 'new array, every item transformed'],
          ['arr.filter(x => x > 5);', 'only the matching items'],
          ['arr.reduce((sum, x) => sum + x, 0);', 'boils it down to one value'],
          ['arr.flatMap(x => [x, x]);', 'map + flatten one level'],
        ],
      },
      {
        title: 'Finding',
        items: [
          ['arr.find(x => x.id === 3);', 'the first match (or undefined)'],
          ['arr.findIndex(x => x > 5);', 'index of the first match (or -1)'],
          ['arr.includes(42);', 'is it in there?'],
          ['arr.some(x => x < 0);', 'is at least one true?'],
          ['arr.every(Boolean);', 'are all of them true?'],
          ['arr.at(-1);', 'the last item'],
        ],
      },
      {
        title: 'Add & remove (mutates!)',
        items: [
          ['arr.push(4);\narr.pop();', 'add to / take from the end'],
          ['arr.unshift(0);\narr.shift();', 'add to / take from the start'],
          ['arr.splice(1, 2);', 'removes 2 items from index 1'],
          ['arr.slice(1, 3);', 'a copy of a part – this does NOT mutate'],
          ['const all = [...a, ...b];', 'concatenate with spread'],
        ],
      },
      {
        title: 'Sorting',
        items: [
          ['nums.sort((a, b) => a - b);', 'numbers ascending (sorts in place!)'],
          ['names.sort((a, b) => a.localeCompare(b));', 'strings, locale-aware'],
          ['arr.toSorted();\narr.toReversed();', 'return a new array, the original stays'],
          ['arr.with(0, "first");', 'a copy with one item replaced'],
        ],
      },
      {
        title: 'Create & convert',
        items: [
          ['Array.from({ length: 3 }, (_, i) => i);', '[0, 1, 2]'],
          ['[...new Set(arr)];', 'without duplicates'],
          ['Object.entries(obj).map(([key, value]) => key);', 'loop over an object as an array'],
          ['Object.groupBy(users, u => u.role);', 'group by a key'],
          ['arr.join(", ");', 'joins into a string'],
        ],
      },
    ],
  },
  {
    id: 'regex',
    title: 'Regex',
    icon: '.*',
    level: 'intermediate',
    lang: 'js',
    tags: ['js', 'regex', 'string'],
    intro: 'Regular expressions: pattern matching in text. They look scary, but a few symbols cover most tasks.',
    sections: [
      {
        title: 'Creating & flags',
        items: [
          ['const re = /macska/i;', 'literal; i = case-insensitive'],
          ['new RegExp(word, "g")', 'built from a variable'],
          ['g  i  m  s  u', 'flags: all matches, ignore case, multiline, . matches newlines, unicode'],
        ],
      },
      {
        title: 'Characters',
        items: [
          ['\\d  \\w  \\s', 'digit, word character, whitespace'],
          ['\\D  \\W  \\S', 'the opposite of the above'],
          ['.', 'any character (except a newline)'],
          ['[abc]  [a-z]  [^0-9]', 'character set, range, negation'],
          ['\\.  \\(  \\/', 'a special character literally: escape it'],
        ],
      },
      {
        title: 'Quantifiers',
        items: [
          ['a*  a+  a?', '0 or more, 1 or more, 0 or 1'],
          ['\\d{4}  \\d{2,4}  \\d{3,}', 'exactly 4, 2 to 4, at least 3'],
          ['<.+?>', 'lazy (?): the shortest possible match'],
        ],
      },
      {
        title: 'Anchors & groups',
        items: [
          ['^start  end$', 'start / end of the text (or of the line with m)'],
          ['\\bcat\\b', 'word boundary: only the word “cat”, not “category”'],
          ['(ab)+   (?:ab)+', 'capturing group, non-capturing group'],
          ['/(?<year>\\d{4})-(?<month>\\d{2})/', 'named group: match.groups.year'],
          ['cat|dog', 'or'],
        ],
      },
      {
        title: 'Using it',
        items: [
          ['/^\\d+$/.test("2026")   // true', 'does it match (true / false)'],
          ['"a1b22".match(/\\d+/g)   // ["1", "22"]', 'all matches with the g flag'],
          ['for (const m of text.matchAll(/#(\\w+)/g)) tags.push(m[1]);', 'loop over matches, with groups'],
          ['"2026-01-31".replace(/(\\d+)-(\\d+)-(\\d+)/, "$3.$2.$1")', 'replace with group references: “31.01.2026”'],
          ['"a, b ,c".split(/\\s*,\\s*/)', 'split by a pattern'],
        ],
      },
      {
        title: 'Common patterns',
        items: [
          ['/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/', 'a simple email check (not perfect, but enough)'],
          ['/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i', 'hex color code'],
          ['str.replace(/\\s+/g, " ").trim()', 'collapse repeated spaces'],
        ],
      },
    ],
  },
  {
    id: 'errors-json',
    title: 'Errors & JSON',
    icon: '⚠',
    level: 'intermediate',
    lang: 'js',
    tags: ['js', 'errors', 'json'],
    intro: 'Catching and throwing errors, the error types, and JSON – how data travels between server, browser and localStorage.',
    sections: [
      {
        title: 'Handling errors',
        items: [
          ['try {\n  risky();\n} catch (error) {\n  console.error(error.message);\n} finally {\n  hideSpinner();\n}', 'try / catch / finally – finally always runs'],
          ['throw new Error("No such user");', 'throw your own error (always throw an Error object)'],
          ['class ValidationError extends Error {\n  constructor(field) {\n    super(`Invalid field: ${field}`);\n    this.name = "ValidationError";\n  }\n}', 'your own error type'],
          ['throw new Error("Save failed", { cause: error });', 'keep the original error (cause)'],
          ['window.addEventListener("unhandledrejection", e => report(e.reason));', 'listen for unhandled promise errors'],
        ],
      },
      {
        title: 'Error types',
        items: [
          ['TypeError', 'a value of the wrong type – e.g. undefined.name'],
          ['ReferenceError', 'a variable that does not exist'],
          ['SyntaxError', 'broken code – or broken JSON for JSON.parse'],
          ['RangeError', 'a value outside the allowed range'],
          ['error instanceof TypeError', 'branch on the type inside catch'],
        ],
      },
      {
        title: 'JSON',
        items: [
          ['JSON.stringify({ name: "Rika", age: 30 })', 'object to text'],
          ['JSON.stringify(data, null, 2)', 'pretty-printed with indentation'],
          ['const user = JSON.parse(text);', 'text to object – throws SyntaxError on bad text'],
          ['JSON.parse(text, (key, value) => key === "date" ? new Date(value) : value)', 'reviver: convert values while parsing'],
          ['undefined, function, Symbol', 'these are left out of JSON, a Date becomes a string'],
        ],
      },
      {
        title: 'Storing in the browser',
        items: [
          ['localStorage.setItem("todos", JSON.stringify(todos));', 'save – it can only store text'],
          ['const todos = JSON.parse(localStorage.getItem("todos") ?? "[]");', 'read it back with a default'],
          ['localStorage.removeItem("todos");  sessionStorage', 'remove; sessionStorage lives until the tab closes'],
        ],
      },
    ],
  },
  {
    id: 'js-globals',
    title: 'Global functions & timers',
    icon: '()',
    level: 'intermediate',
    lang: 'js',
    tags: ['js', 'timers', 'url'],
    intro: 'Built-in functions available everywhere: number parsing, URL encoding, timers and copying.',
    sections: [
      {
        title: 'Numbers',
        items: [
          ['parseInt("08", 10)   parseFloat("3.5kg")', 'text to number – give parseInt the radix'],
          ['isNaN("abc")   Number.isNaN("abc")', 'global isNaN converts first – Number.isNaN is stricter'],
          ['isFinite(x)', 'is it a finite number (not Infinity or NaN)'],
        ],
      },
      {
        title: 'URL',
        items: [
          ['encodeURIComponent("blue & yellow")', 'safely put a value into a URL'],
          ['decodeURIComponent(param)', 'and back'],
          ['const params = new URLSearchParams(location.search);\nparams.get("page");', '?page=2 style parameters, the easy way'],
          ['const url = new URL("/api/users", location.origin);', 'build a URL from parts'],
        ],
      },
      {
        title: 'Timers',
        items: [
          ['const id = setTimeout(() => save(), 500);\nclearTimeout(id);', 'once, after a delay – and cancelling it'],
          ['const id = setInterval(tick, 1000);\nclearInterval(id);', 'repeatedly, until you stop it'],
          ['requestAnimationFrame(draw);', 'for animation: runs before the next frame'],
          ['queueMicrotask(() => …)', 'after the current task, before any setTimeout'],
        ],
      },
      {
        title: 'Copying & more',
        items: [
          ['const copy = structuredClone(original);', 'a deep copy – nested objects included'],
          ['globalThis', 'the global object everywhere (browser, Node, worker)'],
          ['eval(code)', 'runs code from text – don’t use it, it’s a security risk'],
        ],
      },
    ],
  },
  {
    id: 'async-js',
    title: 'Async JavaScript',
    icon: '↻',
    level: 'intermediate',
    lang: 'js',
    tags: ['javascript', 'async'],
    intro: 'Promises, async/await, fetch and the event loop: how to wait for something without freezing the page.',
    sections: [
      {
        title: 'Promise',
        items: [
          ['const p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("done"), 1000);\n});', 'a promise of a value that arrives later'],
          ['p.then(value => use(value))\n .catch(err => show(err))\n .finally(() => hideSpinner());', 'success, error, and what always runs'],
          ['Promise.resolve(42);', 'an already resolved promise'],
        ],
      },
      {
        title: 'async / await',
        items: [
          ['async function load(url) {\n  const res = await fetch(url);\n  return res.json();\n}', 'await waits for the promise'],
          ['try {\n  await load(url);\n} catch (err) {\n  console.error(err);\n}', 'handle errors with try/catch'],
          ['const sleep = ms => new Promise(r => setTimeout(r, ms));', 'waiting: await sleep(500)'],
        ],
      },
      {
        title: 'In parallel',
        items: [
          ['await Promise.all([a(), b()]);', 'need all of them; one failure = failure'],
          ['await Promise.allSettled([a(), b()]);', 'waits for all, failures included'],
          ['await Promise.race([a(), timeout(5000)]);', 'the first to settle wins'],
          ['await Promise.any([a(), b()]);', 'the first to succeed'],
        ],
      },
      {
        title: 'fetch',
        items: [
          ['const res = await fetch("/api/users");\nif (!res.ok) throw new Error(res.status);\nconst users = await res.json();', 'GET + error check (a 404 does not throw on its own!)'],
          ['await fetch("/api/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(user),\n});', 'POST with a JSON body'],
          ['const ctrl = new AbortController();\nfetch(url, { signal: ctrl.signal });\nctrl.abort();', 'cancel a request'],
          ['fetch(url, { signal: AbortSignal.timeout(5000) });', '5 second timeout'],
        ],
      },
      {
        title: 'Event loop – what does it log?',
        items: [
          ['console.log(1);\nsetTimeout(() => console.log(2));\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);\n// 1, 4, 3, 2', 'sync → microtasks (promises) → macrotasks (setTimeout)'],
          ['queueMicrotask(() => flush());', 'schedule your own microtask'],
        ],
      },
    ],
  },
  {
    id: 'dom',
    title: 'DOM manipulation',
    icon: '</>',
    level: 'beginner',
    lang: 'js',
    tags: ['javascript', 'dom'],
    intro: 'Selecting, changing and creating elements, and handling events – no framework needed.',
    sections: [
      {
        title: 'Selecting',
        items: [
          ['document.querySelector(".card");', 'the first match'],
          ['document.querySelectorAll("li");', 'all of them (NodeList, has forEach)'],
          ['document.getElementById("app");', 'by id'],
          ['el.closest(".card");', 'the nearest matching ancestor'],
        ],
      },
      {
        title: 'Content & style',
        items: [
          ['el.textContent = "Hello";', 'safe text'],
          ['el.innerHTML = "<b>Hi</b>";', 'HTML – an XSS risk with user data!'],
          ['el.classList.toggle("active");', 'also add, remove, contains'],
          ['el.dataset.id;', 'the data-id attribute'],
          ['el.style.setProperty("--color", "tomato");', 'a CSS variable from JS'],
          ['el.setAttribute("aria-expanded", "true");', 'write an attribute'],
        ],
      },
      {
        title: 'Create & remove',
        items: [
          ['const li = document.createElement("li");', 'a new element'],
          ['list.append(li);\nlist.prepend(li);', 'at the end / at the start'],
          ['el.remove();', 'remove it'],
          ['el.insertAdjacentHTML("beforeend", html);', 'insert HTML at a position'],
          ['const copy = tpl.content.cloneNode(true);', 'clone a <template>'],
        ],
      },
      {
        title: 'Events',
        items: [
          ['btn.addEventListener("click", handleClick);', 'subscribe'],
          ['event.preventDefault();', 'block the default action (e.g. form submit)'],
          ['list.addEventListener("click", (event) => {\n  const item = event.target.closest("li");\n  if (item) select(item);\n});', 'delegation: one listener for many items'],
          ['el.addEventListener("scroll", fn, { passive: true });', 'options: passive, once, signal'],
          ['document.addEventListener("DOMContentLoaded", init);', 'when the DOM is ready'],
        ],
      },
      {
        title: 'Size & scroll',
        items: [
          ['el.getBoundingClientRect();', 'size and position'],
          ['el.scrollIntoView({ behavior: "smooth" });', 'scrolls to it'],
          ['new IntersectionObserver(onVisible).observe(el);', 'is it visible? (lazy loading, animations)'],
        ],
      },
    ],
  },
  {
    id: 'git',
    title: 'Git',
    icon: '⎇',
    level: 'beginner',
    lang: 'sh',
    tags: ['git', 'tools'],
    intro: 'Everyday Git commands: saving, branches, pushing and undoing.',
    sections: [
      {
        title: 'Getting started',
        items: [
          ['git init', 'new repo in this folder'],
          ['git clone <url>', 'download an existing repo'],
          ['git config --global user.name "Your Name"', 'who you are (once)'],
        ],
      },
      {
        title: 'Everyday',
        items: [
          ['git status', 'what changed?'],
          ['git add .', 'stage every change for the next commit'],
          ['git commit -m "Add navbar"', 'a snapshot with a message'],
          ['git log --oneline', 'compact history'],
          ['git diff', 'what exactly changed'],
        ],
      },
      {
        title: 'Branch',
        items: [
          ['git switch -c feature/menu', 'create a branch and switch to it'],
          ['git switch main', 'switch'],
          ['git merge feature/menu', 'merge into the current branch'],
          ['git branch -d feature/menu', 'delete a branch'],
        ],
      },
      {
        title: 'Remote',
        items: [
          ['git remote -v', 'where does it point?'],
          ['git push -u origin main', 'first push'],
          ['git pull', 'fetch + merge'],
          ['git fetch', 'fetch only'],
        ],
      },
      {
        title: 'Undo',
        items: [
          ['git restore app.js', 'discard local changes'],
          ['git restore --staged app.js', 'unstage'],
          ['git commit --amend', 'fix the last commit (before pushing!)'],
          ['git revert <hash>', 'undo a commit with a new commit'],
          ['git stash\ngit stash pop', 'shelve, then bring back'],
        ],
      },
    ],
  },
  {
    id: 'react-hooks',
    title: 'React hooks',
    icon: '⚛',
    level: 'intermediate',
    lang: 'js',
    tags: ['react', 'javascript'],
    intro: 'State, side effects, refs and context – the hooks you use every day.',
    sections: [
      {
        title: 'useState',
        items: [
          ['const [count, setCount] = useState(0);', 'state + setter'],
          ['setCount(c => c + 1);', 'compute from the previous value'],
          ['setUser(u => ({ ...u, name }));', 'always copy objects, never mutate'],
        ],
      },
      {
        title: 'useEffect',
        items: [
          ['useEffect(() => {\n  document.title = title;\n}, [title]);', 'runs when a dependency changes'],
          ['useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);', 'cleanup: the returned function'],
          ['useEffect(load, []);', 'empty array: only once, on mount'],
        ],
      },
      {
        title: 'useRef',
        items: [
          ['const inputRef = useRef(null);\n<input ref={inputRef} />', 'access a DOM element'],
          ['inputRef.current.focus();', 'it lives in .current'],
          ['const renders = useRef(0);', 'a value that does not trigger a re-render'],
        ],
      },
      {
        title: 'useContext',
        items: [
          ['const ThemeContext = createContext("light");', 'create a context'],
          ['<ThemeContext.Provider value="dark">\n  <App />\n</ThemeContext.Provider>', 'provide a value downwards'],
          ['const theme = useContext(ThemeContext);', 'read it anywhere below'],
        ],
      },
      {
        title: 'Performance',
        items: [
          ['const total = useMemo(() => sum(items), [items]);', 'cache an expensive calculation'],
          ['const onSave = useCallback(() => save(id), [id]);', 'a stable function reference'],
          ['export default memo(Row);', 'only re-renders when props change'],
        ],
      },
      {
        title: 'useReducer & custom hooks',
        items: [
          ['const [state, dispatch] = useReducer(reducer, initial);\ndispatch({ type: "add", item });', 'for more complex state'],
          ['function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return [on, () => setOn(o => !o)];\n}', 'custom hook: its name starts with use…'],
        ],
      },
    ],
  },
];
