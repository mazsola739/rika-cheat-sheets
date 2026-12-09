# Rika cheat sheets

![Rika cheat sheets](assets/img/logo.webp)

Hand-drawn frontend cheat sheets, reusable JavaScript snippets and a learning roadmap you can tick off.

> I started collecting these back in my noob days: whatever I liked or finally understood went in here.
> It kept growing, and slowly turned into a site of its own.

**Live:** https://mazsola739.github.io/rika-cheat-sheets/

| Page | What it does |
| --- | --- |
| [Roadmap](roadmap.html) | My path from frontend to fullstack: HTML, CSS, JavaScript → TypeScript → React, side trips (Next.js, Angular), then Node.js and Express. 5 stages, 145 items. Tick them off; progress stays in the browser, and a minimap on the side shows how colorful it has become. A sticky bar jumps to any stage or topic. Download as an image (`.png`), a checklist (`.md`) or a backup (`.json`), and load a backup back. |
| [Cheat sheets](cheatsheets.html) | 19 sheets in blueprint style (Flexbox, Grid, CSS selectors, colors & background, gradients, shadows, border, button, JS basics, strings, numbers & dates, array methods, regex, errors & JSON, global functions, async, DOM, Git, React hooks). Where there is something to click, a light “poster” sits on top: a Flexbox / Grid playground or a CSS generator (color picker, gradient, shadow, border, button) with a live preview and copyable CSS; the list comes below. Click to copy, print-friendly. |
| [Snippets](snippets.html) | 167 JavaScript snippets in code windows (or as index cards in a box: code on the front, flip for the example): category tabs, grouped by category on the “All” tab, 10 per page with paging, search (`/`), favorites, copy. The ▶ Run button runs the example in the browser (in a separate Web Worker) and shows the result, with a green tick when it matches; code and example can be edited on the card (Ctrl+Enter runs it). |
| [Principles](principles.html) | 50 development principles in eight groups (core ideas, thinking & debugging, workflow, values, SOLID, design, frontend, laws – e.g. KISS, DRY, YAGNI, Early Return, Rubber Duck, Tell Don’t Ask, Murphy) as a catalog, some ideas taken from the [DevIQ](https://deviq.com/principles/) lists, with my own text and pictures, laid out after [refactoring.guru](https://refactoring.guru/): a sidebar tree menu, a ByteByteGo-style rainbow wheel with numbered group boxes (hover lights up the slice, its arrow and its name in the list), picture tiles. Every principle has its own poster meme, problem and solution in code, an analogy, when to use it, pros and cons, related principles. |

## Built with

- HTML, CSS and JavaScript, no framework and no build step
- SVG drawn from code for the principles wheel, the roadmap and the poster memes
- A Web Worker that runs the snippet examples
- Web3Forms behind the Contact me window
- GitHub Pages for hosting

## History

- 2021 – the first version: my favourite JavaScript snippets collected in one file
- 2026 – turned into this site: roadmap, cheat sheets, principles, a snippet runner and hand-drawn art

## Running locally

No build step, plain HTML + CSS + JavaScript. The snippets page loads its source with `fetch`, so it needs
a small web server (opening the file with a double click won’t work):

```bash
python -m http.server 5500
```

Then open http://localhost:5500

## Structure

```
index.html            home page
roadmap.html          roadmap you can tick off
cheatsheets.html      cheat sheets (#flexbox, #grid, …)
snippets.html         snippets
principles.html       principles (KISS, YAGNI, SOLID…)
404.html
assets/
  css/                base.css (shared) + one stylesheet per page
  js/                 common.js (shared: UI strings, illustration, syntax highlighting, copy)
                      roadmap-data.js, cheatsheets-data.js, principles-data.js  ← the content
                      principles-scenes.js  ← the hand-drawn poster memes (SVG)
  img/                logo, brain image and page title pictures (see the README there)
snippets/
  snippets.js         ← the snippet source the page reads
  *.js, array/*.js    the old snippets, one per file
```

## Adding content

**Snippet:** add it to the end of `snippets/snippets.js` (before the `//Synopsis` line), in the same shape:

```js
/*128. myFunction #array

A short description, even several paragraphs.*/

const myFunction = arr => arr.filter(Boolean);

//myFunction([0, 1, false, 2]); // [1, 2]
```

The `#category` can be: `array`, `string`, `number`, `date`, `dom`, `object`, `function`, `type`, `node`.
The `//` lines at the end become the “Example” block.

**Cheat sheet:** a new object in the `assets/js/cheatsheets-data.js` array. One row: `['code', 'explanation']`.

**Principle:** a new card in the `cards` array of `assets/js/principles-data.js` (`big`, `name`, `group`, `summary`, `why`, `bad`, `good`, `watch`). With the same `id`, the longer write-up goes into the `guide` list (`problem`, `analogy`, `when`, `pros`, `cons`, `related`), the poster text into `posters` (`title`, `caption`), its place within the group into `order`, and the picture into `assets/js/principles-scenes.js` (a function that returns a 400 × 300 SVG).

**Roadmap item:** `assets/js/roadmap-data.js`. One item: `['key', 'Label', 'good']` (the level is optional: `must` by default, or `good` / `extra`).
Don’t rename the key later: saved ticks are tied to it.

## Planned

- **Design patterns** cheat sheet, based on [refactoring.guru](https://refactoring.guru/design-patterns),
  e.g. [Factory Method](https://refactoring.guru/design-patterns/factory-method). Details to come.

## Publishing (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `main` / `(root)`. Thanks to the `.nojekyll` file GitHub
doesn’t run Jekyll on it; the files go out as they are.

## Sources

Snippets 1–127 come from the [30 seconds of code](https://www.30secondsofcode.org/) project
([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), via Fatos Morina’s collection.
Snippets 128–167 were written for this site.
Fonts: [Nunito](https://fonts.google.com/specimen/Nunito),
[Shantell Sans](https://fonts.google.com/specimen/Shantell+Sans) and, for the cheat sheet titles,
[Big Shoulders Stencil Display](https://fonts.google.com/specimen/Big+Shoulders+Stencil+Display) (Google Fonts, OFL).

## Support

If these sheets made something click for you, you can [sponsor me](https://mazsola739.github.io/mazsola739/support/) 🦄
(GitHub Sponsors). The more you know, the more colorful it gets.

## License

The code is under the [MIT License](LICENSE). Snippets 1–127 stay under CC BY 4.0 (see above).
The brain, logo and title banner images (`assets/img/`) were made with AI; no open license applies to them.
