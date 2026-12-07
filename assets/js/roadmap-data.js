/*
 * The roadmap content, following my own path:
 * HTML, CSS, JavaScript → TypeScript → React, with the occasional detour towards Next.js and Angular,
 * then Node.js and Express, to become fullstack.
 *
 * An item: [key, label, level?]
 *  - label: the English text shown for the item
 *  - level: 'must' = must know (default), 'good' = good to know, 'extra' = optional extra
 *
 * Stage colors come from the site palette (common.js): the light felt-tip shade and the ink shade.
 *
 * Keep the topic id and the item keys stable: the saved checkmarks are tied to them
 * ("topic.key", e.g. "css.flexbox"). If you rename a key, the old checkmark is lost.
 */
window.ROADMAP = {
  id: 'frontend',
  title: 'Roadmap: frontend → fullstack',
  /*
   * What I already know: these come ticked on a first visit, so the page shows my own path.
   * Whole topics by id, single items as "topic.key". A visitor's own ticks (or Reset) replace them.
   */
  known: {
    topics: ['web', 'html', 'css', 'js', 'git', 'tools', 'ts', 'build', 'modern-css', 'browser',
      'react-basics', 'hooks', 'angular', 'node', 'express', 'patterns'],
    items: [
      'pkg.npm', 'pkg.scripts', 'pkg.semver', 'pkg.yarn', 'pkg.bun',
      'security.https', 'security.cors', 'security.xss',
      'perf.lighthouse', 'perf.images', 'perf.aria',
      'react-adv.context', 'react-adv.lazy', 'react-adv.errorb', 'react-adv.portals', 'react-adv.hoc',
      'routing.react-router', 'routing.params',
      'state.context', 'state.redux', 'state.mobx',
      'data.fetch', 'data.loading',
      'forms.controlled',
      'ui.styling',
      'testing.unit', 'testing.rtl', 'testing.e2e',
      'fullstack.connect', 'fullstack.proxy', 'fullstack.docker',
      'deploy.pages', 'deploy.env', 'deploy.ci',
    ],
  },
  stages: [
    {
      id: 'basics',
      title: 'Basics',
      subtitle: 'Where it all started · HTML, CSS, JavaScript',
      color: window.Rika.COLORS.green.light,
      accent: window.Rika.COLORS.green.ink,
      topics: [
        {
          id: 'web',
          title: 'How the web works',
          items: [
            ['internet', 'How does the internet work?'],
            ['http', 'HTTP / HTTPS, request and response'],
            ['dns', 'DNS and domain names'],
            ['hosting', 'What is hosting?'],
            ['browser', 'How browsers work', 'good'],
          ],
        },
        {
          id: 'html',
          title: 'HTML',
          items: [
            ['basics', 'Basics, document structure'],
            ['semantic', 'Semantic HTML'],
            ['forms', 'Forms and validation'],
            ['a11y', 'Accessibility (a11y) basics'],
            ['seo', 'SEO basics', 'good'],
          ],
        },
        {
          id: 'css',
          title: 'CSS',
          items: [
            ['selectors', 'Selectors and specificity'],
            ['boxmodel', 'Box model'],
            ['flexbox', 'Flexbox'],
            ['grid', 'Grid'],
            ['responsive', 'Responsive design, media queries'],
            ['position', 'Positioning, z-index'],
            ['vars', 'CSS variables (custom properties)'],
            ['animation', 'Transitions and animations', 'good'],
          ],
        },
        {
          id: 'js',
          title: 'JavaScript',
          items: [
            ['syntax', 'Syntax, variables, types'],
            ['functions', 'Functions, scope, closures'],
            ['arrays', 'Arrays, objects, array methods'],
            ['dom', 'DOM manipulation'],
            ['events', 'Events, bubbling, delegation'],
            ['es6', 'ES6+: destructuring, spread, modules'],
            ['async', 'Promise, async / await'],
            ['fetch', 'Fetch API / AJAX'],
            ['errors', 'Error handling: try / catch'],
            ['deep', 'Hoisting, this, prototypes', 'good'],
          ],
        },
        {
          id: 'git',
          title: 'Git & GitHub',
          items: [
            ['basics', 'init, add, commit, push'],
            ['branch', 'Branches, merging, conflicts'],
            ['github', 'GitHub: repos, pull requests'],
            ['messages', 'Good commit messages', 'good'],
            ['advanced', 'rebase, stash, cherry-pick', 'extra'],
          ],
        },
        {
          id: 'tools',
          title: 'Tools',
          items: [
            ['vscode', 'VS Code and useful extensions'],
            ['devtools', 'Browser DevTools'],
            ['terminal', 'Basic terminal commands'],
            ['search', 'Searching smart: MDN, docs'],
          ],
        },
      ],
    },
    {
      id: 'typescript',
      title: 'TypeScript & tooling',
      subtitle: 'Safer code, smoother work · types, builds, packages',
      color: window.Rika.COLORS.orange.light,
      accent: window.Rika.COLORS.orange.ink,
      topics: [
        {
          id: 'ts',
          title: 'TypeScript',
          items: [
            ['types', 'Basic types'],
            ['interfaces', 'interface vs. type'],
            ['generics', 'Generics'],
            ['narrowing', 'Type narrowing'],
            ['utility', 'Utility types (Partial, Pick…)', 'good'],
          ],
        },
        {
          id: 'pkg',
          title: 'Package managers',
          items: [
            ['npm', 'npm'],
            ['scripts', 'npm scripts'],
            ['semver', 'Versions, package-lock'],
            ['yarn', 'yarn', 'good'],
            ['pnpm', 'pnpm', 'good'],
            ['bun', 'Bun', 'good'],
          ],
        },
        {
          id: 'build',
          title: 'Build tools',
          items: [
            ['vite', 'Vite'],
            ['eslint', 'ESLint'],
            ['prettier', 'Prettier'],
            ['biome', 'Biome', 'good'],
          ],
        },
        {
          id: 'modern-css',
          title: 'Modern CSS',
          items: [
            ['sass', 'Sass / SCSS', 'good'],
            ['modules', 'CSS Modules', 'good'],
            ['tailwind', 'Tailwind CSS', 'good'],
            ['bem', 'BEM naming', 'good'],
            ['cssinjs', 'CSS-in-JS (styled-components, Emotion)', 'extra'],
          ],
        },
        {
          id: 'browser',
          title: 'BOM & browser APIs',
          items: [
            ['bom', 'BOM: window, location, history'],
            ['storage', 'localStorage, sessionStorage'],
            ['observer', 'IntersectionObserver', 'good'],
          ],
        },
        {
          id: 'security',
          title: 'Web security',
          items: [
            ['https', 'HTTPS'],
            ['cors', 'CORS'],
            ['xss', 'XSS and how to avoid it'],
            ['csp', 'Content Security Policy', 'good'],
            ['owasp', 'OWASP Top 10', 'good'],
          ],
        },
        {
          id: 'perf',
          title: 'Performance & a11y',
          items: [
            ['lighthouse', 'Lighthouse, DevTools Performance'],
            ['images', 'Image optimization, lazy loading'],
            ['aria', 'ARIA, keyboard navigation'],
            ['cwv', 'Core Web Vitals', 'good'],
          ],
        },
      ],
    },
    {
      id: 'react',
      title: 'React',
      subtitle: 'The main line · components, hooks, state',
      color: window.Rika.COLORS.blue.light,
      accent: window.Rika.COLORS.blue.ink,
      topics: [
        {
          id: 'react-basics',
          title: 'React basics',
          items: [
            ['jsx', 'JSX'],
            ['components', 'Components and props'],
            ['state', 'State'],
            ['conditional', 'Conditional rendering'],
            ['lists', 'Lists and keys'],
            ['events', 'Handling events'],
            ['composition', 'Composition vs. inheritance', 'good'],
          ],
        },
        {
          id: 'hooks',
          title: 'Hooks',
          items: [
            ['usestate', 'useState'],
            ['useeffect', 'useEffect'],
            ['useref', 'useRef'],
            ['usecontext', 'useContext'],
            ['custom', 'Writing custom hooks'],
            ['usememo', 'useMemo, useCallback', 'good'],
            ['usereducer', 'useReducer', 'good'],
          ],
        },
        {
          id: 'react-adv',
          title: 'Advanced React',
          items: [
            ['context', 'Context API'],
            ['lazy', 'Suspense and lazy loading', 'good'],
            ['errorb', 'Error boundaries', 'good'],
            ['portals', 'Portals', 'good'],
            ['hoc', 'HOCs, render props', 'extra'],
          ],
        },
        {
          id: 'routing',
          title: 'Routing',
          items: [
            ['react-router', 'React Router'],
            ['params', 'URL params, nested routes'],
            ['tanstack-router', 'TanStack Router', 'extra'],
          ],
        },
        {
          id: 'state',
          title: 'State management',
          items: [
            ['context', 'Context + useReducer'],
            ['redux', 'Redux Toolkit', 'good'],
            ['zustand', 'Zustand', 'good'],
            ['mobx', 'MobX', 'extra'],
          ],
        },
        {
          id: 'data',
          title: 'Data fetching',
          items: [
            ['fetch', 'fetch / axios'],
            ['loading', 'Loading and error states'],
            ['query', 'TanStack Query (react-query)', 'good'],
            ['graphql', 'GraphQL (Apollo)', 'extra'],
          ],
        },
        {
          id: 'forms',
          title: 'Forms',
          items: [
            ['controlled', 'Controlled inputs'],
            ['rhf', 'React Hook Form', 'good'],
            ['zod', 'Validation: Zod', 'good'],
          ],
        },
        {
          id: 'ui',
          title: 'Styling & UI libraries',
          items: [
            ['styling', 'CSS Modules or Tailwind'],
            ['shadcn', 'shadcn/ui', 'extra'],
            ['mui', 'MUI', 'extra'],
            ['chakra', 'Chakra UI', 'extra'],
          ],
        },
        {
          id: 'testing',
          title: 'Testing',
          items: [
            ['unit', 'Unit tests: Vitest / Jest'],
            ['rtl', 'React Testing Library'],
            ['e2e', 'E2E: Playwright / Cypress', 'good'],
          ],
        },
      ],
    },
    {
      id: 'detours',
      title: 'Detours',
      subtitle: 'Sometimes I wandered off · Next.js, Angular, mobile and desktop apps',
      color: window.Rika.COLORS.pink.light,
      accent: window.Rika.COLORS.pink.ink,
      topics: [
        {
          id: 'next',
          title: 'Next.js & rendering',
          items: [
            ['next', 'Next.js'],
            ['app-router', 'App Router, layouts'],
            ['modes', 'SSR, SSG, ISR'],
            ['rsc', 'Server Components', 'good'],
          ],
        },
        {
          id: 'angular',
          title: 'Angular',
          items: [
            ['components', 'Components, templates, data binding'],
            ['services', 'Services, dependency injection'],
            ['router', 'Angular Router'],
            ['forms', 'Reactive forms'],
            ['rxjs', 'RxJS, observables'],
            ['ngrx', 'NgRx', 'good'],
            ['signals', 'Signals', 'good'],
          ],
        },
        {
          id: 'beyond',
          title: 'Mobile & desktop',
          items: [
            ['react-native', 'React Native (mobile)', 'extra'],
            ['electron', 'Electron (desktop)', 'extra'],
          ],
        },
      ],
    },
    {
      id: 'fullstack',
      title: 'Node.js → fullstack',
      subtitle: 'The server side · Node.js, Express, databases, deployment',
      color: window.Rika.COLORS.purple.light,
      accent: window.Rika.COLORS.purple.ink,
      topics: [
        {
          id: 'node',
          title: 'Node.js',
          items: [
            ['basics', 'Node.js basics, modules (CommonJS, ESM)'],
            ['fs', 'Files and paths: fs, path'],
            ['loop', 'Event loop, async I/O'],
            ['cli', 'Your own CLI and npm package', 'good'],
          ],
        },
        {
          id: 'express',
          title: 'Express.js',
          items: [
            ['routes', 'Routes and route parameters'],
            ['middleware', 'Middleware'],
            ['rest', 'REST API design'],
            ['errors', 'Error handling, status codes'],
            ['validation', 'Input validation'],
          ],
        },
        {
          id: 'db',
          title: 'Databases',
          items: [
            ['sql', 'SQL basics'],
            ['sqlite', 'SQLite'],
            ['postgres', 'PostgreSQL / MySQL', 'good'],
          ],
        },
        {
          id: 'fullstack',
          title: 'Fullstack',
          items: [
            ['connect', 'Connecting frontend and backend'],
            ['proxy', 'CORS and a dev proxy'],
            ['api-tests', 'API tests (Supertest)', 'good'],
            ['docker', 'Docker', 'good'],
          ],
        },
        {
          id: 'deploy',
          title: 'Deploy',
          items: [
            ['pages', 'GitHub Pages'],
            ['vercel', 'Vercel / Netlify'],
            ['env', 'Environment variables, builds'],
            ['ci', 'CI: GitHub Actions', 'good'],
          ],
        },
        {
          id: 'patterns',
          title: 'Design patterns',
          items: [
            ['clean', 'Clean code, SOLID basics', 'good'],
            ['js-patterns', 'Module, Observer, Factory', 'good'],
            ['react-patterns', 'React patterns: compound, container', 'good'],
          ],
        },
      ],
    },
  ],
};
