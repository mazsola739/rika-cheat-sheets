/*
 * Development principles.
 *
 * One card:
 *  - big:     the large label on the front (an abbreviation or one word)
 *  - name:    the full name (as it is called in the field)
 *  - group:   'core' | 'solid' | 'design' | 'frontend'
 *  - summary: one sentence on the essence
 *  - why:     why it helps
 *  - bad / good: short code example
 *  - watch:   what to look out for, when not to overdo it
 *  - lang:    code highlighting language ('js' by default)
 */
window.PRINCIPLES = {
  groups: {
    core: 'Core ideas',
    debug: 'Thinking & debugging',
    workflow: 'Workflow',
    values: 'Values',
    solid: 'SOLID',
    design: 'Design',
    frontend: 'Frontend',
    laws: 'Laws',
  },
  cards: [
    {
      id: 'kiss',
      big: 'KISS',
      name: 'Keep It Simple, Stupid',
      group: 'core',
      summary: 'Always pick the simplest, easiest-to-understand solution – don’t try to write clever-looking, tricky one-liners.',
      why: 'Simple code is easier to read, test and fix. Complexity breeds bugs and slows everyone down – including future you.',
      bad: 'const isEven = n => (n % 2 === 0 ? true : false) === true;',
      good: 'const isEven = n => n % 2 === 0;',
      watch: 'Simple ≠ incomplete: error handling and accessibility are not “complexity”.',
    },
    {
      id: 'yagni',
      big: 'YAGNI',
      name: "You Aren't Gonna Need It",
      group: 'core',
      summary: 'Only build what you need right now. No complicated extras “just in case they come in handy one day”.',
      why: 'Every extra feature means more code, tests and maintenance – and often it is never needed, or needed in a different shape.',
      bad: "function formatPrice(price, currency = 'HUF', locale, rounding, plugins = []) {\n  // 5 options, only 1 is used today\n}",
      good: 'const formatPrice = price => `${price} Ft`;',
      watch: 'YAGNI does not mean “never plan ahead”: clean, easy-to-extend code is still welcome.',
    },
    {
      id: 'dry',
      big: 'DRY',
      name: "Don't Repeat Yourself",
      group: 'core',
      summary: 'If you are pasting the same 3–4 lines of code for the second or third time, move them into a function of their own.',
      why: 'If the same rule lives in three places, you will forget two of them when it changes.',
      bad: 'if (user.age >= 18) showShop();\nif (user.age >= 18) showCheckout();',
      good: 'const isAdult = user => user.age >= 18;\n\nif (isAdult(user)) {\n  showShop();\n  showCheckout();\n}',
      watch: 'Don’t overdo it: two similar-looking pieces of code are not always the same knowledge (see AHA).',
    },
    {
      id: 'aha',
      big: 'AHA',
      name: 'Rule of Three · Avoid Hasty Abstractions',
      group: 'core',
      summary: 'Don’t worry about writing the same thing twice – only make a shared template or function when you would have to write it a third time.',
      why: 'An abstraction made too early fills up with ifs and flags. Duplication is cheaper than the wrong abstraction.',
      bad: 'function renderCard(item, isUser, isProduct, hidePrice, compact) {\n  // a new flag for every new use\n}',
      good: 'function UserCard(user) { /* ... */ }\nfunction ProductCard(product) { /* ... */ }',
      watch: 'Once the pattern is clear, go ahead and merge.',
    },
    {
      id: 'boy-scout',
      big: 'Scout',
      name: 'The Boy Scout Rule',
      group: 'core',
      summary: 'Always leave the code a little cleaner than you found it (delete a useless comment, or rename a badly named variable).',
      why: 'Small fixes – a better name, removed dead code – add up over time without a big rewrite.',
      bad: '// TODO: fix this later (2019)\nconst d = getD(u);',
      good: 'const discount = getDiscount(user);',
      watch: 'Keep it small: big refactors deserve their own task and their own commit.',
    },
    {
      id: 'premature-optimization',
      big: 'Work, right, fast',
      name: 'Make It Work, Make It Right, Make It Fast',
      group: 'debug',
      summary: 'First make it work (even if it’s ugly). Then clean up the code. Only then – and only if it’s really slow – make it fast.',
      why: 'Most code is never the bottleneck. Clever speed tricks make code unreadable exactly where they gain nothing.',
      bad: 'for (let i = arr.length; i--; ) total += arr[i] | 0;',
      good: 'const total = arr.reduce((sum, n) => sum + n, 0);',
      watch: 'Still avoid the obviously slow things, like putting 10,000 items into the DOM at once.',
    },
    {
      id: 'srp',
      big: 'S',
      name: 'Single Responsibility Principle',
      group: 'solid',
      summary: 'A function should do one thing only. If its name contains “and” (like validateAndSaveUser), split it into two functions.',
      why: 'If one function fetches data, formats it and writes the DOM, any change can break the others.',
      bad: 'async function showUser(id) {\n  const user = await fetch(`/api/users/${id}`).then(r => r.json());\n  el.innerHTML = `<b>${user.name.toUpperCase()}</b>`;\n}',
      good: 'const loadUser = id => fetch(`/api/users/${id}`).then(r => r.json());\nconst formatName = user => user.name.toUpperCase();\nconst renderName = (el, name) => (el.textContent = name);',
      watch: 'Not every line needs its own function: a “responsibility” is a meaningful unit.',
    },
    {
      id: 'ocp',
      big: 'O',
      name: 'Open/Closed Principle',
      group: 'solid',
      summary: 'Open for extension, closed for modification: add new code instead of editing old code.',
      why: 'If every new case means editing a big if-chain, sooner or later you break an old case.',
      bad: "function area(shape) {\n  if (shape.type === 'circle') return Math.PI * shape.r ** 2;\n  if (shape.type === 'square') return shape.a ** 2;\n  // every new shape = edit this function\n}",
      good: 'const areas = {\n  circle: s => Math.PI * s.r ** 2,\n  square: s => s.a ** 2,\n};\nconst area = shape => areas[shape.type](shape);\n// new shape = one new line in areas',
      watch: 'Don’t make everything pluggable up front (YAGNI) – only where new cases really keep coming.',
    },
    {
      id: 'lsp',
      big: 'L',
      name: 'Liskov Substitution Principle',
      group: 'solid',
      summary: 'A subtype must work everywhere its parent type is expected.',
      why: 'If the “special” version behaves differently, surprising bugs show up where nobody expects them.',
      bad: "class Bird { fly() { return 'flying'; } }\n\nclass Penguin extends Bird {\n  fly() { throw new Error('Penguins cannot fly'); }\n}",
      good: "class Bird { move() { return 'moving'; } }\n\nclass Penguin extends Bird {\n  move() { return 'swimming'; }\n}",
      watch: 'In frontend it often applies to props: a button variant should accept the same props as the plain button.',
    },
    {
      id: 'isp',
      big: 'I',
      name: 'Interface Segregation Principle',
      group: 'solid',
      summary: 'No one should depend on things they don’t use.',
      why: 'Small, focused interfaces (or props) are easier to understand, test and replace.',
      bad: '<Avatar user={user} />\n// Avatar only needs the photo and the name',
      good: '<Avatar src={user.photo} name={user.name} />',
      watch: 'Don’t split too far: 15 tiny props are not better either.',
    },
    {
      id: 'dip',
      big: 'D',
      name: 'Dependency Inversion Principle',
      group: 'solid',
      summary: 'Depend on abstractions, not on concrete implementations.',
      why: 'If a dependency is passed in from outside, it is easy to swap – or to fake in a test.',
      bad: "function saveNote(note) {\n  localStorage.setItem('note', JSON.stringify(note));\n}",
      good: "const saveNote = (note, storage = localStorage) =>\n  storage.setItem('note', JSON.stringify(note));\n\n// in a test: saveNote(note, fakeStorage)",
      watch: 'You don’t have to pass in everything – only what you might really swap.',
    },
    {
      id: 'soc',
      big: 'SoC',
      name: 'Separation of Concerns',
      group: 'design',
      summary: 'Keep different concerns apart: content, presentation, behaviour.',
      why: 'On the web it is HTML, CSS and JS; in React it means splitting UI from logic. Then each part can change on its own.',
      bad: '<button onclick="this.style.color=\'red\'; save()">Save</button>',
      good: "// HTML: <button class=\"save\">Save</button>\n// CSS:  .save.done { color: red; }\nsaveBtn.addEventListener('click', () => {\n  save();\n  saveBtn.classList.add('done');\n});",
      watch: 'It is about responsibilities, not files: one component can still be cleanly separated.',
    },
    {
      id: 'composition',
      big: 'Composition',
      name: 'Composition over inheritance',
      group: 'design',
      summary: 'Build from small pieces instead of deep inheritance chains.',
      why: 'Inheritance is rigid: children inherit everything, wanted or not. Composition is flexible – it is how React works.',
      bad: 'class Button {}\nclass IconButton extends Button {}\nclass RedIconButton extends IconButton {}',
      good: '<Button color="red">\n  <Icon name="heart" /> Like\n</Button>',
      watch: 'Inheritance is not forbidden: a short, clear “is a kind of” relationship is fine.',
    },
    {
      id: 'demeter',
      big: 'Demeter',
      name: 'Law of Demeter',
      group: 'design',
      summary: 'Only talk to your direct friends; don’t reach through other objects’ insides.',
      why: 'Long dot chains break whenever an inner structure changes.',
      bad: 'const city = order.customer.address.city.name;',
      good: 'const city = getShippingCity(order);',
      watch: 'For plain data, like a JSON response, dot chains are fine; the rule is about objects with behaviour.',
    },
    {
      id: 'pola',
      big: 'POLA',
      name: 'Principle of Least Astonishment',
      group: 'design',
      summary: 'Code and UI should behave the way people expect.',
      why: 'If getUser() also deletes something, or a link acts like a button, that is a surprise – which means a bug.',
      bad: 'function getUser(id) {\n  cache.clear();\n  return users[id];\n}',
      good: 'function getUser(id) {\n  return users[id];\n}',
      watch: 'In the UI too: “Cancel” should not save, and the red button should be the dangerous one.',
    },
    {
      id: 'ssot',
      big: 'SSOT',
      name: 'Single Source of Truth',
      group: 'design',
      summary: 'Each piece of data has one real home; everything else is derived from it.',
      why: 'If the cart total is stored in its own state too, sooner or later it drifts from the sum of the items.',
      bad: 'const [items, setItems] = useState([]);\nconst [total, setTotal] = useState(0); // kept in sync by hand',
      good: 'const [items, setItems] = useState([]);\nconst total = items.reduce((sum, i) => sum + i.price, 0);',
      watch: 'If the calculation is expensive, use useMemo – but still derive it from the items.',
    },
    {
      id: 'fail-fast',
      big: 'Fail fast',
      name: 'Fail fast',
      group: 'debug',
      summary: 'When bad data gets in, stop right away with a clear error message – don’t let the program collapse halfway in a confusing way.',
      why: 'An early error points at the real problem; bad data carried along silently explodes somewhere else.',
      bad: 'function setAge(age) {\n  user.age = Number(age) || 0; // "abc" silently becomes 0\n}',
      good: 'function setAge(age) {\n  if (!Number.isInteger(age) || age < 0) throw new Error(`Invalid age: ${age}`);\n  user.age = age;\n}',
      watch: 'Don’t show raw errors to users: catch them at the edge and show a friendly message.',
    },
    {
      id: 'convention',
      big: 'Convention',
      name: 'Convention over configuration',
      group: 'design',
      summary: 'Sensible defaults and shared habits mean less to configure.',
      why: 'If a file’s name or place already tells what it is (like Next.js’s app/ folder), no extra setup is needed.',
      bad: "routes.register('/about', require('./src/views/pages/AboutPage.jsx'));",
      good: '// app/about/page.jsx  ->  served at /about automatically',
      watch: 'Write the conventions down (README), or they feel like magic.',
    },
    {
      id: 'progressive-enhancement',
      big: 'PE',
      name: 'Progressive enhancement',
      group: 'frontend',
      summary: 'Start with a working base (HTML), add the looks (CSS), then the extras (JS).',
      why: 'If JavaScript fails to load or the network is slow, the page is still usable.',
      bad: '<div onclick="submitForm()">Send</div>',
      good: '<form action="/send" method="post">\n  <button>Send</button>\n</form>\n// JS can still enhance it with fetch()',
      watch: 'Not every app must work without JS – but content and forms ideally should.',
    },
    {
      id: 'mobile-first',
      big: 'Mobile first',
      name: 'Mobile-first design',
      group: 'frontend',
      lang: 'css',
      summary: 'Design for the small screen first, then add for bigger screens.',
      why: 'A small screen forces you to focus on what matters, and the CSS gets simpler with min-width media queries.',
      bad: '.grid { display: grid; grid-template-columns: repeat(4, 1fr); }\n\n@media (max-width: 600px) {\n  .grid { grid-template-columns: 1fr; }\n}',
      good: '.grid { display: grid; }\n\n@media (min-width: 600px) {\n  .grid { grid-template-columns: repeat(4, 1fr); }\n}',
      watch: 'Mobile first is about content too: what matters most on the screen?',
    },
    {
      id: 'immutability',
      big: 'Immutable',
      name: 'Immutability',
      group: 'frontend',
      summary: 'Don’t change existing data – make a new copy instead.',
      why: 'No hidden side effects, and React notices the change.',
      bad: 'state.todos.push(todo);\nsetState(state); // same object, React may not re-render',
      good: 'setTodos(todos => [...todos, todo]);',
      watch: 'For deeply nested data, a helper library (like Immer) or structuredClone can help.',
    },
    {
      id: 'pure-functions',
      big: 'Pure',
      name: 'Pure functions',
      group: 'frontend',
      summary: 'Same input, same output – and nothing outside is touched.',
      why: 'Pure functions are easy to test, easy to cache and reusable anywhere.',
      bad: 'let total = 0;\nconst addToTotal = n => (total += n);',
      good: 'const add = (a, b) => a + b;',
      watch: 'You do need side effects (fetch, DOM, saving) – just keep them at the edges.',
    },
    {
      id: 'magic-numbers',
      big: 'Magic numbers',
      name: 'No Magic Numbers',
      group: 'core',
      summary: 'Don’t drop bare numbers into the code: give them a constant with a telling name (like MIN_ADULT_AGE = 18).',
      why: 'The name tells what the number means, and when it changes you edit it in one place.',
      bad: 'if (age >= 18 && cart.length <= 20) {\n  price = price * 0.73;\n}',
      good: 'const MIN_ADULT_AGE = 18;\nconst MAX_CART_ITEMS = 20;\nconst NET_PRICE_RATE = 0.73;\n\nif (age >= MIN_ADULT_AGE && cart.length <= MAX_CART_ITEMS) {\n  price = price * NET_PRICE_RATE;\n}',
      watch: 'Obvious values like 0, 1 or 100 (percent) usually don’t need a constant.',
    },
    {
      id: 'self-documenting',
      big: 'Good names',
      name: 'Self-Documenting Code',
      group: 'core',
      summary: 'Use names so clear (calculateTotalPrice instead of calc) that the code makes sense right away, without comments.',
      why: 'Comments go stale, but names change together with the code. A good name saves a lot of head-scratching.',
      bad: '// calculate the total price with tax\nfunction calc(a, b) {\n  return a * b * 1.27;\n}',
      good: 'const VAT_MULTIPLIER = 1.27;\n\nfunction calculateTotalPrice(unitPrice, quantity) {\n  return unitPrice * quantity * VAT_MULTIPLIER;\n}',
      watch: 'Comments still have a place when they explain WHY (say, a browser quirk), not WHAT.',
    },
    {
      id: 'early-return',
      big: 'Early return',
      name: 'Early Return (guard clauses)',
      group: 'core',
      summary: 'Rule out the invalid or special cases first with return, and you avoid the deeply nested if-else maze.',
      why: 'The happy path reads straight down without indentation, and the exceptions sit together at the top.',
      bad: 'function getDiscount(user) {\n  if (user) {\n    if (user.isActive) {\n      if (user.orders > 10) {\n        return 0.1;\n      }\n    }\n  }\n  return 0;\n}',
      good: 'function getDiscount(user) {\n  if (!user || !user.isActive) return 0;\n  if (user.orders <= 10) return 0;\n  return 0.1;\n}',
      watch: 'If a function has ten returns, it is probably doing too much (SRP).',
    },
    {
      id: 'dead-code',
      big: 'Dead code',
      name: 'Dead Code Removal',
      group: 'core',
      summary: 'Don’t keep old commented-out code “just to be safe” – delete it, Git remembers it anyway.',
      why: 'Dead code is noise: it distracts, misleads searches, and nobody dares to delete it.',
      bad: 'function total(items) {\n  // let sum = 0;\n  // for (const item of items) sum += item.price;\n  // return sum;\n  return items.reduce((sum, item) => sum + item.price, 0);\n}',
      good: 'function total(items) {\n  return items.reduce((sum, item) => sum + item.price, 0);\n}',
      watch: 'If you are scared to delete it, commit first – you can always bring it back from there.',
    },
    {
      id: 'rubber-duck',
      big: 'Rubber duck',
      name: 'Rubber Duck Debugging',
      group: 'debug',
      summary: 'When you are stuck, explain your code out loud to an object, line by line – by the end, you will spot the bug yourself.',
      why: 'Explaining forces you not to skip anything: you say what the code actually does, not what you think it does.',
      bad: '// stare at the screen for 2 hours\n// change random things until it works',
      good: '// Line 1: I take the list of users.\n// Line 2: I keep the active ones... wait,\n// isActive is the string "false", not false!',
      watch: 'If the duck doesn’t help, take a break or ask a person – that’s rubber-ducking too, it just talks back.',
    },
    {
      id: 'user-input',
      big: 'Trust no input',
      name: 'Never Trust User Input',
      group: 'debug',
      summary: 'Always check what the user typed: what if they enter text instead of a number, or leave the field empty?',
      why: 'Users make mistakes, rush, and sometimes type bad things on purpose. Whatever comes in must be checked.',
      bad: 'const age = Number(input.value);\nsaveUser({ age }); // "" becomes 0, "abc" becomes NaN',
      good: "const age = Number(input.value);\nif (!input.value.trim() || !Number.isInteger(age) || age < 0) {\n  showError('Please enter your age as a whole number.');\n  return;\n}\nsaveUser({ age });",
      watch: 'Browser validation (required, type="number") is handy, but the server must check too – that check can’t be bypassed.',
    },
    {
      id: 'gigo',
      big: 'GIGO',
      name: 'Garbage In, Garbage Out',
      group: 'debug',
      summary: 'Feed the program bad or incomplete data and the result will be bad too – when something’s wrong, check the input first.',
      why: 'Many bugs live not in the logic but in the incoming data. Start looking there and you save a lot of time.',
      bad: '// the chart looks wrong\n// → rewrite the chart code for 3 hours',
      good: 'console.table(data); // first, look at what came in\n// → half the prices are strings: "1 200" instead of 1200',
      watch: 'Don’t only look at the input while debugging: convert and check it at the edge of the program.',
    },
    {
      id: 'divide-conquer',
      big: 'Divide & conquer',
      name: 'Divide and Conquer',
      group: 'debug',
      summary: 'Break a big task (“build a web shop”) into tiny, roughly 15-minute steps (“first, just show one product’s name”).',
      why: 'A small step is done quickly, easy to check, and if it breaks you know where to look.',
      bad: '// TODO: build the web shop',
      good: '// 1. show one product name\n// 2. show a list of products\n// 3. add an "Add to cart" button\n// 4. show the number of items in the cart',
      watch: 'Don’t over-plan: write down the first few steps, the rest becomes clear along the way.',
    },
    {
      id: 'no-copy-paste',
      big: 'No blind copy',
      name: 'No Copy-Paste Without Understanding',
      group: 'workflow',
      summary: 'Never paste code from the internet or an AI without understanding every single line.',
      why: 'What you don’t understand, you can’t fix. Pasted code can hide bugs, outdated tricks or security holes.',
      bad: "// found it somewhere, no idea why it works\ndocument.querySelectorAll('*').forEach((el) => (el.style.zoom = 1.0001));",
      good: "// I know what every line does – and why\nconst card = document.querySelector('.card');\ncard.classList.toggle('is-open');",
      watch: 'Copying isn’t forbidden – understand it first, rename things your way, and test it.',
    },
    {
      id: 'commit-often',
      big: 'Commit often',
      name: 'Commit Early, Commit Often',
      group: 'workflow',
      lang: 'sh',
      summary: 'Save your work in Git after every small working step, so you can always go back to a working state.',
      why: 'Small commits are save points: if you break something, you lose minutes, not half a day.',
      bad: 'git add .\ngit commit -m "stuff"   # once a week, 87 files changed',
      good: 'git add src/cart.js\ngit commit -m "Show the item count on the cart icon"',
      watch: 'The message should say what the change does – “fix” or “stuff” means nothing six months later.',
    },
    {
      id: 'read-error',
      big: 'Read the error',
      name: 'Read the Error Message',
      group: 'workflow',
      summary: 'Don’t panic at the red text: the error message almost always tells you exactly which file, which line and what went wrong.',
      why: 'The error message is your fastest clue: the type (TypeError), the description and the location lead you to the bug in seconds.',
      bad: "// TypeError: Cannot read properties of undefined (reading 'name')\n// → close the console, change random things",
      good: "// TypeError: ... (reading 'name') at cart.js:42\n// → line 42: user is undefined. Where does user come from?",
      watch: 'If you don’t understand the message, search for it – the essential part, without your own file names.',
    },
    {
      id: 'code-for-humans',
      big: 'For humans',
      name: 'Code for Humans, Not Machines',
      group: 'workflow',
      summary: 'The computer runs ugly code too, but in six months you (or a teammate) will have to understand what you wrote.',
      why: 'Code is read far more often than it is written. Readability saves time, money and nerves.',
      bad: "const r = u.filter(x => x.a && !x.d).map(x => ({ ...x, n: x.f + ' ' + x.l }));",
      good: 'const activeUsers = users.filter((user) => user.isActive && !user.isDeleted);\nconst withFullNames = activeUsers.map((user) => ({\n  ...user,\n  fullName: `${user.firstName} ${user.lastName}`,\n}));',
      watch: 'Readable doesn’t mean wordy: extra lines and comments make reading harder, too.',
    },
    {
      id: 'communication',
      big: 'Communication',
      name: 'Communication (XP value)',
      group: 'values',
      lang: 'text',
      summary: 'Code, commits and pull requests are messages too: write them so the other person understands.',
      why: 'Most team problems aren’t technical: someone didn’t know about something. Good communication is cheaper than any bug fix.',
      bad: 'PR title: fix\nDescription: (empty)',
      good: 'PR title: Fix the cart total when an item is removed\n\nWhat: the total ignored removed items.\nWhy: users saw the old price at checkout.\nHow to test: add 2 items, remove 1, check the total.',
      watch: 'More words aren’t always better: put the point first and the details after.',
    },
    {
      id: 'feedback',
      big: 'Feedback',
      name: 'Feedback (XP value)',
      group: 'values',
      lang: 'sh',
      summary: 'Ask for and give feedback as early and as often as you can: from tests, reviews and users.',
      why: 'The shorter the loop between a mistake and noticing it, the cheaper the fix.',
      bad: 'npm test   # once a week, right before the release',
      good: 'npm test -- --watch   # every save runs the tests',
      watch: 'Feedback is about the code, not the person – and stay open when it’s meant for you.',
    },
    {
      id: 'courage',
      big: 'Courage',
      name: 'Courage (XP value)',
      group: 'values',
      lang: 'sh',
      summary: 'Dare to delete, rewrite and say no when the code or the plan is heading the wrong way.',
      why: 'Bad code doesn’t get better because we are afraid to touch it. Tests and Git give you the courage.',
      bad: '# “Don’t touch it, it works somehow.”\n# 2,000 lines that nobody understands',
      good: 'git switch -c refactor/cart\n# small steps, tests green after each one\ngit commit -m "Split cart.js into smaller modules"',
      watch: 'Courage isn’t recklessness: get tests and a commit in place first, then do the big rewrite.',
    },
    {
      id: 'respect',
      big: 'Respect',
      name: 'Respect (XP value)',
      group: 'values',
      lang: 'text',
      summary: 'Respect your teammates, your users and the future reader of the code – a review is about the code, not the person.',
      why: 'Where nobody fears questions or mistakes, everyone learns faster.',
      bad: 'Review comment: “Who wrote this garbage?”',
      good: 'Review comment: “This loop runs twice for each item – could we\nfilter first? Happy to pair on it if you like.”',
      watch: 'Respect doesn’t mean saying yes to everything: honest, kind criticism is respect too.',
    },
    {
      id: 'illegal-states',
      big: 'Illegal states',
      name: 'Make Illegal States Unrepresentable',
      group: 'design',
      summary: 'Design your types so that impossible states can’t even be written down.',
      why: 'If the compiler rejects the bad combination, you don’t have to hunt for it at runtime.',
      bad: 'type Request = {\n  isLoading: boolean;\n  data?: User;\n  error?: string;\n};\n// loading + data + error at once? Possible. And wrong.',
      good: "type Request =\n  | { status: 'loading' }\n  | { status: 'success'; data: User }\n  | { status: 'error'; error: string };",
      watch: 'Don’t overdo it: use it where a bad combination can really happen.',
    },
    {
      id: 'parse-dont-validate',
      big: 'Parse > validate',
      name: "Parse, Don't Validate",
      group: 'design',
      summary: 'Don’t just check incoming data: turn it into a safe type once, and use that from then on.',
      why: 'If you only check, the rest of the code still receives “anything”, and you have to check again everywhere.',
      bad: "function isValidEmail(text) {\n  return text.includes('@');\n}\nif (isValidEmail(input)) send(input); // still just a string",
      good: "function parseEmail(text) {\n  const email = text.trim().toLowerCase();\n  if (!email.includes('@')) throw new Error(`Not an email: ${text}`);\n  return { kind: 'email', value: email };\n}\nsend(parseEmail(input)); // send() only accepts an Email",
      watch: 'Parse at the edges (forms, API responses); inside, you can trust the type.',
    },
    {
      id: 'tell-dont-ask',
      big: "Tell, don't ask",
      name: "Tell, Don't Ask",
      group: 'design',
      summary: 'Don’t pull an object’s state out to decide for it: tell it what to do.',
      why: 'The decision lives next to the data, so the rule lives in one place.',
      bad: 'if (account.balance >= amount) {\n  account.balance -= amount;\n}',
      good: 'account.withdraw(amount);\n// withdraw() checks the balance itself',
      watch: 'Plain data structures (like JSON) don’t need a method for everything.',
    },
    {
      id: 'encapsulation',
      big: 'Encapsulation',
      name: 'Encapsulation',
      group: 'design',
      summary: 'Keep the internals inside: show only a small, stable surface to the outside.',
      why: 'What nobody sees from the outside, you can rewrite freely without breaking anything.',
      bad: 'const counter = { count: 0 };\ncounter.count = -5; // anyone can break it',
      good: 'function createCounter() {\n  let count = 0;\n  return {\n    increment: () => ++count,\n    value: () => count,\n  };\n}',
      watch: 'Don’t hide everything: what users really need should be easy to reach.',
    },
    {
      id: 'descriptive-errors',
      big: 'Clear errors',
      name: 'Descriptive Error Messages',
      group: 'debug',
      summary: 'An error message should say what happened, where, and what you can do – not just “Error”.',
      why: 'A good error message saves the developer minutes and the user frustration.',
      bad: "throw new Error('Error');",
      good: 'throw new Error(\n  `Could not load the cart for user ${userId}: the server answered 503. Try again in a minute.`\n);',
      watch: 'Don’t show internals to users (stack traces, passwords, SQL) – those belong in the logs.',
    },
    {
      id: 'red-green-refactor',
      big: 'Red-green-refactor',
      name: 'Red, Green, Refactor (TDD)',
      group: 'workflow',
      summary: 'First write a failing test (red), then the simplest code that passes (green), then clean it up (refactor).',
      why: 'The test says up front what you want, green proves it works, and refactoring makes it nice.',
      bad: '// write 300 lines, then maybe a test\nfunction slugify(text) { /* ... */ }',
      good: "test('slugify makes a URL-friendly name', () => {\n  expect(slugify('Hello World')).toBe('hello-world'); // red\n});\nconst slugify = (text) => text.toLowerCase().replace(/\\s+/g, '-'); // green\n// refactor: rename, tidy up, keep it green",
      watch: 'Not everything needs TDD: for experiments and prototypes, writing the code first is fine.',
    },
    {
      id: 'vertical-slices',
      big: 'Vertical slices',
      name: 'Vertical Slices',
      group: 'workflow',
      lang: 'text',
      summary: 'Build one feature through every layer (UI, logic, data) instead of building layer by layer.',
      why: 'Each step then ends with something working that can be tried and shown.',
      bad: 'Week 1: the whole database\nWeek 2: the whole API\nWeek 3: the whole UI\nWeek 4: nothing works together',
      good: 'Day 1: “Add to cart” – button, API, database row\nDay 2: “Remove from cart” – button, API, database row\nDay 3: “Cart total” – …',
      watch: 'Shared foundations (like the database connection) still need doing once – just not all of them up front.',
    },
    {
      id: 'git-50-72',
      big: '50/72',
      name: 'The 50/72 Rule of Git',
      group: 'workflow',
      lang: 'text',
      summary: 'Commit message: a title of about 50 characters, a blank line, then a body wrapped at 72 characters.',
      why: 'The title then fits in git log and on GitHub, and the body stays readable in every tool.',
      bad: 'fixed the thing with the cart where sometimes the total was wrong when you removed stuff and also some css',
      good: 'Fix the cart total after removing an item\n\nThe total was computed before the item was removed,\nso users saw the old price at checkout. It is now\nderived from the items on every change.',
      watch: 'It’s not about counting characters: the title should say in one sentence what the commit does.',
    },
    {
      id: 'murphy',
      big: 'Murphy',
      name: "Murphy's Law",
      group: 'laws',
      summary: 'Anything that can go wrong will go wrong – so plan for it: handle errors and edge cases.',
      why: 'The network will be slow, the list empty, the user will double-click. Plan for it and nothing surprises you.',
      bad: "const user = await fetch('/api/me').then((r) => r.json());\nrender(user.name);",
      good: "try {\n  const res = await fetch('/api/me');\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  const user = await res.json();\n  render(user?.name ?? 'Guest');\n} catch (error) {\n  showError('Could not load your profile.');\n}",
      watch: 'Don’t freeze up: plan for the likely failures, not every imaginable disaster.',
    },
    {
      id: 'hofstadter',
      big: 'Hofstadter',
      name: "Hofstadter's Law",
      group: 'laws',
      lang: 'text',
      summary: 'It always takes longer than you expect – even when you take that into account.',
      why: 'Estimates come up short again and again: surprise bugs, meetings and small things always turn up.',
      bad: 'Estimate: “Login page? 2 hours.”',
      good: 'Login page:\n- form and layout: 2 h\n- validation and errors: 2 h\n- API and tests: 3 h\n- the unexpected: +50%\n→ about 1.5 days',
      watch: 'An estimate isn’t a promise: if it turns out longer, say so early.',
    },
    {
      id: 'postel',
      big: 'Postel',
      name: "Postel's Law (Robustness Principle)",
      group: 'laws',
      summary: 'Be liberal in what you accept, and conservative in what you send.',
      why: 'Your system copes with slightly sloppy input, while your output stays clean and predictable.',
      bad: "// the user typed ' 1 200 Ft ' with spaces\nconst price = Number(input); // NaN",
      good: "const price = Number(input.replace(/[^\\d.,]/g, '').replace(',', '.'));\n// accept loosely, store strictly: always a plain number",
      watch: 'Overly lenient input can be a security hole: after accepting loosely, always convert and check.',
    },
    {
      id: 'gall',
      big: 'Gall',
      name: "Gall's Law",
      group: 'laws',
      lang: 'text',
      summary: 'A complex system that works grew from a simple system that worked – one designed complex from scratch rarely works.',
      why: 'A simple system can be understood, tried out and extended step by step.',
      bad: 'v1.0: microservices, event bus, 3 databases, admin panel\n→ never launched',
      good: 'v0.1: one page, one form, saves to a file\nv0.2: + a database\nv0.3: + login\n→ live since week one',
      watch: 'Starting simple doesn’t mean sloppy: a clean structure makes growing easier.',
    },
  ],
};

/*
 * Short description of the groups (in the catalog, under the group title).
 */
window.PRINCIPLES.groupInfo = {
  core: 'The basics: keep it simple, skip the unnecessary, and handle repetition wisely.',
  debug: 'Thinking and debugging: how to break a task down and how to find the bug fast.',
  workflow: 'Learning and workflow: habits that help you grow faster and suffer less.',
  values: 'Values: what helps a team work well together – communication, feedback, courage and respect.',
  solid: 'Five principles for keeping modules and components small, swappable and extensible.',
  design: 'How to split and connect code so it stays predictable and easy to change.',
  frontend: 'Principles that matter most in the browser and in React.',
  laws: 'Laws: half-joking but very true observations about building software.',
};

/*
 * The longer parts of a principle's page, keyed by the card's id:
 *  - problem: what goes wrong if you don't follow it
 *  - analogy: an everyday analogy
 *  - when:    when to use it (list)               [string, …]
 *  - pros / cons: advantages and disadvantages    [string, …]
 *  - related: related principles                  [['id', string], …]
 */
window.PRINCIPLES.guide = {
  kiss: {
    problem: 'A simple task gets an over-engineered solution: extra conditions, layers and “clever” tricks that nobody understands later.',
    analogy: 'A light switch doesn’t need a touchscreen and an app. It clicks up and down, and everyone gets it.',
    when: [
      'When choosing between two solutions: start with the one that has fewer moving parts.',
      'In code review: if something is hard to explain, it can probably be simpler.',
    ],
    pros: [
      'Easier to read, test and hand over.',
      'Fewer places for bugs to hide.',
    ],
    cons: [
      '“Simple” is partly a matter of opinion: what is simple to you may still be new to others.',
    ],
    related: [
      ['yagni', 'KISS keeps the solution simple, YAGNI keeps the feature list short.'],
      ['premature-optimization', 'clever speed tricks often work against KISS.'],
    ],
  },
  yagni: {
    problem: 'Options, parameters and extension points go into the code for a future need that may never come.',
    analogy: 'You don’t buy an eight-seater in case eight of you go on a trip one day. If that day comes, you rent one.',
    when: [
      'When you catch yourself saying “this might come in handy later”.',
      'When planning a feature: build today’s need and leave tomorrow’s for tomorrow.',
    ],
    pros: [
      'Less code, fewer tests, less maintenance.',
      'What was actually asked for ships sooner.',
    ],
    cons: [
      'If an extension is certain and coming soon, putting it off can mean more work later.',
    ],
    related: [
      ['kiss', 'both fight the unnecessary: YAGNI keeps features small, KISS keeps the solution small.'],
      ['ocp', 'build extension points only where new cases really keep coming.'],
    ],
  },
  dry: {
    problem: 'The same rule (say, who counts as an adult) is copied into several places, and when it changes only one copy gets fixed.',
    analogy: 'Your phone keeps a number in one place in your contacts, not at the bottom of every message. When it changes, you edit it once.',
    when: [
      'When you are about to write the same business rule or calculation a second time.',
      'With constants: “magic numbers” (like 18 or 0.27) deserve a name.',
    ],
    pros: [
      'One change = one place to edit.',
      'The name (like isAdult) explains the rule, too.',
    ],
    cons: [
      'Merging too much ties together code that should change separately.',
    ],
    related: [
      ['aha', 'the counterweight of DRY: don’t merge too early.'],
      ['ssot', 'the same idea for data: every value has one real home.'],
    ],
  },
  aha: {
    problem: 'Two similar pieces of code are merged too early into one shared function, which then gets a new flag for every new case.',
    analogy: 'You don’t sew one outfit that is both a wedding suit and a hiking jacket. First see what it is really for.',
    when: [
      'When you want to merge on the second similar piece: wait for the third.',
      'When a shared function keeps getting more true/false parameters.',
    ],
    pros: [
      'The abstraction comes from a real pattern, not a guess.',
      'Separate code can change separately.',
    ],
    cons: [
      'Some repetition stays for a while, and you have to accept it on purpose.',
    ],
    related: [
      ['dry', 'AHA is not against DRY; it just asks for patience.'],
      ['yagni', 'early abstractions are often built “just in case”.'],
    ],
  },
  'boy-scout': {
    problem: 'Everyone sees the bad names and the dead code, but nobody touches them, so the code slowly gets worse.',
    analogy: 'You leave the campsite after picking up the litter – even the bits you didn’t drop.',
    when: [
      'When you are working in a file anyway and spot a bad name or a useless line.',
      'While fixing a bug: leave the code around the fix easier to read.',
    ],
    pros: [
      'The code improves by itself, without a big rewrite.',
      'Small, safe steps.',
    ],
    cons: [
      'Too much “cleaning” in one commit makes the real change harder to review.',
    ],
    related: [
      ['kiss', 'the best direction for cleanup: simpler, shorter, clearer.'],
      ['srp', 'splitting an oversized function is a good scout task.'],
    ],
  },
  'premature-optimization': {
    problem: 'Code gets “sped up” with unreadable tricks in places that were never slow.',
    analogy: 'You don’t buy a race car for trips to the corner shop. First find out where the traffic jam is.',
    when: [
      'Before speeding anything up: measure (DevTools Performance, Lighthouse).',
      'When a piece of code became hard to read just for speed.',
    ],
    pros: [
      'Your time goes where it really matters.',
      'The code stays readable.',
    ],
    cons: [
      'Basic performance (image size, bundle size) is still worth watching from day one.',
    ],
    related: [
      ['kiss', 'the readable solution comes first; speed it up only with a reason.'],
      ['pure-functions', 'a pure function’s result is easy to cache if measuring says you need to.'],
    ],
  },
  srp: {
    problem: 'One function loads the data, formats it and renders it. Change any part and the others may break.',
    analogy: 'In a restaurant the cook cooks, the waiter serves and the cashier bills. If the cook has to run the till too, both get slower.',
    when: [
      'When a function’s honest name would contain “and” (loadAndRender).',
      'When one component fetches, calculates and displays at the same time.',
    ],
    pros: [
      'Smaller pieces that are easy to test.',
      'A change lands in one place.',
    ],
    cons: [
      'With too many tiny pieces it is hard to follow what calls what.',
    ],
    related: [
      ['soc', 'the same idea at a bigger scale: keeping concerns apart.'],
      ['pure-functions', 'formatting can be a pure function, while the side effect stays apart.'],
    ],
  },
  ocp: {
    problem: 'Every new case means editing the same big if/switch chain, and it is easy to break an old case on the way.',
    analogy: 'You plug a new device into a power strip – no need to open up the wall.',
    when: [
      'When the same switch keeps getting new branches.',
      'For plugins, themes and formatters – where new variants really keep coming.',
    ],
    pros: [
      'Old, tested code stays untouched.',
      'A new case = one new line or file.',
    ],
    cons: [
      'Built-in extensibility is needless complexity if no new case ever comes.',
    ],
    related: [
      ['yagni', 'make it extensible only where you already see the need.'],
      ['dip', 'code that depends on an abstraction makes it easy to plug in a new variant.'],
    ],
  },
  lsp: {
    problem: 'A subclass or component variant behaves differently from its parent and causes bugs where the parent was expected.',
    analogy: 'If a charger says USB-C, it should work in any USB-C port, not just the maker’s own phone.',
    when: [
      'With inheritance: can the child do everything the parent promises?',
      'With component variants: do they accept the same props as the base?',
    ],
    pros: [
      'Variants can be swapped safely.',
      'Fewer “if (x instanceof Y)” checks in the code.',
    ],
    cons: [
      'Sometimes it means rethinking the whole hierarchy.',
    ],
    related: [
      ['composition', 'if inheritance can’t keep the promise, composition is often the better path.'],
      ['pola', 'a bad subtype causes surprises – exactly what POLA wants to avoid.'],
    ],
  },
  isp: {
    problem: 'A component or function receives a whole big object but uses only two fields of it.',
    analogy: 'The pizza courier needs your address, not your whole ID card.',
    when: [
      'When a component is hard to reuse with other data because it expects one specific object.',
      'When testing: if you need a huge fake object for a tiny test.',
    ],
    pros: [
      'It is clear what each piece needs.',
      'Easier to reuse and to test.',
    ],
    cons: [
      'Too many tiny props or parameters get unwieldy, too.',
    ],
    related: [
      ['srp', 'a small, focused interface serves one responsibility.'],
      ['demeter', 'if you only get what you need, you don’t have to dig through other objects.'],
    ],
  },
  dip: {
    problem: 'The code is welded to one concrete thing (localStorage, fetch, a specific API), so it is hard to test or replace.',
    analogy: 'You don’t wire a lamp to the power plant; you plug it into a socket. Behind it there can be solar, the grid or a generator.',
    when: [
      'When you would swap a dependency for a fake in a test.',
      'When a service (storage, API, logging) is likely to be replaced.',
    ],
    pros: [
      'Easy to test with a fake dependency.',
      'The implementation can change without rewriting the caller.',
    ],
    cons: [
      'More parameters and one more layer to understand.',
    ],
    related: [
      ['ocp', 'a new implementation can be plugged in behind the abstraction without touching old code.'],
      ['pure-functions', 'if side effects are passed in, the rest of the code can stay pure.'],
    ],
  },
  soc: {
    problem: 'Content, styling and behaviour are mixed in one line, so nothing can change on its own.',
    analogy: 'In a house, water, electricity and gas run in separate lines. Fixing one doesn’t mean touching the other two.',
    when: [
      'When an inline style or inline event handler is about to go into the HTML.',
      'In React: when data fetching and display are mixed in one component.',
    ],
    pros: [
      'Each layer can change and be tested on its own.',
      'Easier teamwork (say, a designer on the CSS, a developer on the JS).',
    ],
    cons: [
      'Too many layers slow you down, too, if a tiny change touches five files.',
    ],
    related: [
      ['srp', 'SoC is the big picture; SRP is the same idea for one function or module.'],
      ['progressive-enhancement', 'separate HTML, CSS and JS layers are what make progressive enhancement possible.'],
    ],
  },
  composition: {
    problem: 'A deep inheritance chain grows (Button → IconButton → RedIconButton…), and every new combination needs a new class.',
    analogy: 'Building with bricks: the pieces snap together in any order, no new set needed for every shape.',
    when: [
      'When variants combine (colour × size × icon).',
      'In React almost always: children, props, custom hooks.',
    ],
    pros: [
      'Flexible: the pieces combine freely.',
      'No “fragile base class” whose change breaks everything.',
    ],
    cons: [
      'More small pieces to wire together.',
    ],
    related: [
      ['lsp', 'when inheritance breaks LSP, composition is the way out.'],
      ['srp', 'small single-purpose pieces are easy to compose into anything.'],
    ],
  },
  demeter: {
    problem: 'Code reaches deep into other objects with long dot chains, so every inner change breaks many places.',
    analogy: 'In a shop you pay the cashier; you don’t reach into the till for your change.',
    when: [
      'When three or four dots follow each other on an object with behaviour.',
      'At module boundaries: other modules should only see the public functions.',
    ],
    pros: [
      'The inner structure is free to change.',
      'Fewer hidden dependencies.',
    ],
    cons: [
      'It can lead to lots of tiny pass-through functions.',
    ],
    related: [
      ['isp', 'if you only get the data you need, you don’t have to reach through others.'],
      ['soc', 'everyone minds their own business.'],
    ],
  },
  pola: {
    problem: 'A function or button does something other than its name or look promises.',
    analogy: 'If the blue tap gives hot water, someone is going to get burned.',
    when: [
      'When naming: get… only reads, set… only writes.',
      'In the UI: with familiar icons, colours and positions.',
    ],
    pros: [
      'Code can be understood from its names alone.',
      'Fewer user mistakes and support questions.',
    ],
    cons: [
      '“Expected” can differ between teams and cultures.',
    ],
    related: [
      ['lsp', 'a subtype shouldn’t surprise either: it should do what the parent promises.'],
      ['convention', 'shared conventions give people exactly what they expect.'],
    ],
  },
  ssot: {
    problem: 'The same data is stored in two places (say, the items and a separate count), and over time they drift apart.',
    analogy: 'The family calendar hangs on the fridge. If everyone keeps their own notes, someone will turn up at the dentist on the wrong day.',
    when: [
      'When a value can be calculated from existing state – then don’t store it separately.',
      'When the same data sits in the URL, in state and in localStorage at once.',
    ],
    pros: [
      'No contradictions between data.',
      'Less syncing code.',
    ],
    cons: [
      'Expensive derivations need memoizing, which is one more step.',
    ],
    related: [
      ['dry', 'DRY says it about knowledge, SSOT says it about data.'],
      ['immutability', 'new copies make it easy to recompute every derived value.'],
    ],
  },
  'fail-fast': {
    problem: 'The code silently “fixes” bad data (say, turns it into 0), and the bug only shows up much later, somewhere else.',
    analogy: 'A smoke alarm goes off when the toast burns, not when the kitchen does.',
    when: [
      'At the start of functions: check the input and throw a clear error.',
      'When loading config: if a required value is missing, stop the startup.',
    ],
    pros: [
      'The error shows up where it started.',
      'Bad data never reaches the database.',
    ],
    cons: [
      'Too many checks can make code noisy.',
    ],
    related: [
      ['pola', 'a silently “fixed” value is a surprise, too.'],
      ['pure-functions', 'a pure function’s input is easy to check right at the start.'],
    ],
  },
  convention: {
    problem: 'Everything must be set up and registered by hand, so the setup is longer than the code itself.',
    analogy: 'In most kitchens the cutlery is in a drawer. Even as a guest you don’t have to ask where the spoons are.',
    when: [
      'For file names and folders: follow the framework’s usual structure.',
      'In your own code: consistent naming (every hook starts with use…).',
    ],
    pros: [
      'Less setup, a faster start.',
      'New teammates find their way quickly.',
    ],
    cons: [
      'If you don’t know the convention, it feels like magic.',
    ],
    related: [
      ['pola', 'conventions make code predictable.'],
      ['kiss', 'less configuration, fewer moving parts.'],
    ],
  },
  'progressive-enhancement': {
    problem: 'Every part of the page depends on JavaScript, so if JS fails to load nothing works – not even the Send button.',
    analogy: 'A stopped escalator is still a staircase: slower, but it gets you up.',
    when: [
      'For forms, links and navigation: use real <form>, <a> and <button>.',
      'On content sites (blogs, docs, web shops).',
    ],
    pros: [
      'Usable on slow networks and old devices.',
      'Better accessibility and SEO.',
    ],
    cons: [
      'For heavily interactive apps (like a drawing tool) it adds little.',
    ],
    related: [
      ['soc', 'separate HTML, CSS and JS layers make it possible.'],
      ['mobile-first', 'both start from the smallest, most modest case.'],
    ],
  },
  'mobile-first': {
    problem: 'The page is built for big screens, the mobile version is bolted on with overrides, and the CSS fills up with exceptions.',
    analogy: 'First you pack a backpack with what you really need. If you get a bigger suitcase, the extras can come along.',
    when: [
      'For every new layout: the base styles are for the narrow screen.',
      'When planning content: what goes at the top of the screen?',
    ],
    pros: [
      'Simpler, shorter CSS.',
      'Most visitors come on mobile – it works best for them.',
    ],
    cons: [
      'For dense desktop tools (like table-heavy admin pages) the other way round can be more practical.',
    ],
    related: [
      ['progressive-enhancement', 'the same thought: start small and add step by step.'],
      ['kiss', 'a small screen forces simplicity.'],
    ],
  },
  immutability: {
    problem: 'You change an existing array or object in place: React doesn’t notice, and the data changes unexpectedly elsewhere too.',
    analogy: 'You don’t fix a contract with an eraser: you write a new version and keep the old one.',
    when: [
      'When updating React or Redux state.',
      'When several places read one object: don’t change it under their feet.',
    ],
    pros: [
      'Changes are easy to detect (new reference = new data).',
      'Undo and “time-travel” debugging come almost for free.',
    ],
    cons: [
      'Lots of copying can be slower with big data, and wordy with deep structures.',
    ],
    related: [
      ['pure-functions', 'a pure function doesn’t change its input – it returns a new value.'],
      ['ssot', 'if the real data never changes in place, derived values stay trustworthy.'],
    ],
  },
  'pure-functions': {
    problem: 'A function’s result depends on an outside variable, or it changes something along the way, so the same call gives different results.',
    analogy: 'On a calculator 2 + 2 is always 4, no matter how often or who presses it.',
    when: [
      'For calculating, formatting and filtering – any logic that isn’t input or output.',
      'In React components: rendering should be pure; side effects go into useEffect or event handlers.',
    ],
    pros: [
      'Nothing to set up for tests.',
      'Results can be cached (memoization).',
    ],
    cons: [
      'A real app can’t be pure functions only – side effects need a home, too.',
    ],
    related: [
      ['immutability', 'a pure function doesn’t change its input.'],
      ['srp', 'splitting the calculation from the side effect gives two clear responsibilities.'],
    ],
  },
  'magic-numbers': {
    problem: 'Unexplained numbers sit in the code (18, 0.73, 86400), and nobody knows where they came from or where else to change them.',
    analogy: 'A recipe doesn’t say “add 7”; it says “7 grams of sugar”. The name and the unit give it meaning.',
    when: [
      'When a number stands for a business rule (age limit, tax rate, a limit).',
      'When the same number appears in several places.',
    ],
    pros: [
      'The code explains itself.',
      'It can be changed in one place.',
    ],
    cons: [
      'Overdone constants (ONE = 1) just add noise.',
    ],
    related: [
      ['dry', 'a constant is the smallest form of DRY.'],
      ['self-documenting', 'a good name speaks for the number.'],
    ],
  },
  'self-documenting': {
    problem: 'Abbreviations and empty names (d, tmp, data2, calc) mean every line has to be read twice.',
    analogy: 'Spice jars have labels. Nobody wants to find the cinnamon by sniffing every jar.',
    when: [
      'For every new variable and function.',
      'When you are about to write a comment above a line: try renaming first.',
    ],
    pros: [
      'Fewer comments that can go stale.',
      'Easier code review and searching.',
    ],
    cons: [
      'Very long names (activeUsersSortedByNameWithoutAdmins) are hard to read, too.',
    ],
    related: [
      ['magic-numbers', 'a constant’s name is documentation, too.'],
      ['code-for-humans', 'names are for the reader, not the machine.'],
    ],
  },
  'early-return': {
    problem: 'Conditions nest inside each other, the code drifts right, and soon you can’t tell which else belongs to which if.',
    analogy: 'The bouncer at the door turns away whoever can’t come in – inside, nobody needs checking again.',
    when: [
      'When validating input at the start of a function.',
      'When your code is indented more than three or four levels deep.',
    ],
    pros: [
      'Flatter, easier-to-read code.',
      'The exceptions are in one visible place.',
    ],
    cons: [
      'In a long function, scattered returns make it harder to follow.',
    ],
    related: [
      ['fail-fast', 'an early return is the simplest tool for failing fast.'],
      ['user-input', 'bad input stopped at the top goes no further.'],
    ],
  },
  'dead-code': {
    problem: 'Old commented-out blocks and never-called functions pile up in the file, and everyone works around them.',
    analogy: 'Clothes you haven’t worn in years just take up the wardrobe. If you ever need one, there’s a photo of it (Git).',
    when: [
      'Before committing: check for leftover commented-out code.',
      'When your editor greys out a variable or function nobody uses.',
    ],
    pros: [
      'Shorter, cleaner files.',
      'Searches only find living code.',
    ],
    cons: [
      'Without Git, deleting really is final – so use version control.',
    ],
    related: [
      ['commit-often', 'what is committed can be deleted without fear.'],
      ['boy-scout', 'deleting a dead block is a perfect scout task.'],
    ],
  },
  'rubber-duck': {
    problem: 'You stare at the same code for hours and your eyes slide over the bug, because you see what you expect to see.',
    analogy: 'While giving someone directions, you realise you took the wrong turn yourself.',
    when: [
      'When you have been stuck on the same bug for over half an hour.',
      'Before asking for help: it often solves itself on the way.',
    ],
    pros: [
      'It’s free and always available.',
      'It forces step-by-step thinking.',
    ],
    cons: [
      'People in the office may look at you funny.',
    ],
    related: [
      ['divide-conquer', 'line by line = broken into small steps.'],
      ['read-error', 'reading the error message out loud is half the battle.'],
    ],
  },
  'user-input': {
    problem: 'The program assumes every field is filled in correctly and gets confused by empty text, letters or overly long input.',
    analogy: 'A cashier counts the money even when you say it’s exactly ten thousand.',
    when: [
      'For every form, URL parameter and API response.',
      'When input goes into HTML: escape it, or you risk XSS.',
    ],
    pros: [
      'Fewer weird bugs and crashes.',
      'A safer application.',
    ],
    cons: [
      'More code and more error messages to write.',
    ],
    related: [
      ['fail-fast', 'stop right away, and clearly, on bad input.'],
      ['gigo', 'without checks, garbage in becomes garbage out.'],
    ],
  },
  gigo: {
    problem: 'You spend hours fixing the logic when the real problem is data that arrived in the wrong shape or incomplete.',
    analogy: 'Even the best cook can’t make good soup from rotten vegetables.',
    when: [
      'When a result looks odd: log the input first.',
      'When loading data (CSV, API, forms).',
    ],
    pros: [
      'Faster debugging.',
      'Cleaner data across the whole system.',
    ],
    cons: [
      'Cleaning data is dull and often more work than the feature itself.',
    ],
    related: [
      ['user-input', 'checked input is the antidote to GIGO.'],
      ['rubber-duck', 'say out loud what came in – it often shows right there.'],
    ],
  },
  'divide-conquer': {
    problem: 'The task feels too big, you don’t know where to start, and the half-done code doesn’t run for ages.',
    analogy: 'You eat an elephant one bite at a time.',
    when: [
      'At the start of every new feature.',
      'When debugging: switch off half the code and see which half the bug is in.',
    ],
    pros: [
      'There is always a working state.',
      'Progress is visible, which keeps you going.',
    ],
    cons: [
      'Without a big picture, the steps can drift apart.',
    ],
    related: [
      ['commit-often', 'one commit after every small step.'],
      ['srp', 'small tasks become small functions.'],
    ],
  },
  'no-copy-paste': {
    problem: 'Snippets nobody understands end up in the project, and when they break, nobody can fix them.',
    analogy: 'You don’t sign a contract without reading it – even if a friend recommended it.',
    when: [
      'With code taken from a forum, a blog or an AI.',
      'When you couldn’t explain what a line does.',
    ],
    pros: [
      'You actually learn from it.',
      'You can fix it when it breaks.',
    ],
    cons: [
      'Slower than pasting without thinking.',
    ],
    related: [
      ['rubber-duck', 'if you can explain it to the duck, you understand it.'],
      ['read-error', 'you will understand the errors of code you understand.'],
    ],
  },
  'commit-often': {
    problem: 'Days go by without a commit, then something breaks with nowhere to go back to – or everything lands in one giant commit.',
    analogy: 'In a video game you save before the boss fight. You don’t want to restart from the very beginning.',
    when: [
      'After every small step that works.',
      'Before trying something risky (a big refactor, an upgrade).',
    ],
    pros: [
      'You can always step back.',
      'The history tells how the project was built.',
    ],
    cons: [
      'Too-tiny commits make the history noisy – you can squash them.',
    ],
    related: [
      ['divide-conquer', 'small step, small commit.'],
      ['dead-code', 'what is committed can be deleted without fear.'],
    ],
  },
  'read-error': {
    problem: 'The console flashes red, you glance past it and start guessing at fixes.',
    analogy: 'When a warning light comes on in the car, you don’t tape over it – you look up what it means.',
    when: [
      'With every error: read the first line and the location.',
      'When the stack trace is long: find your own file in it.',
    ],
    pros: [
      'Faster debugging, less guessing.',
      'You learn the language of common errors.',
    ],
    cons: [
      'Sometimes the message shows only the symptom and the cause is elsewhere (see GIGO).',
    ],
    related: [
      ['gigo', 'if everything looks fine where the error points, check the input.'],
      ['rubber-duck', 'read the error message out loud.'],
    ],
  },
  'code-for-humans': {
    problem: 'The code is short and “clever”, but months later even its author can’t tell what it does.',
    analogy: 'You write the shopping list so your partner can still read it in the shop.',
    when: [
      'For all code someone else will read – which is all of it.',
      'Before code review: read it as if someone else wrote it.',
    ],
    pros: [
      'Easier teamwork and onboarding.',
      'Fewer bugs from misunderstandings.',
    ],
    cons: [
      'Sometimes the code gets a few lines longer.',
    ],
    related: [
      ['self-documenting', 'clear names are written for the human reader.'],
      ['kiss', 'simple code is the most readable code.'],
    ],
  },
  communication: {
    problem: 'Everyone keeps their plans in their own head, and misunderstandings only show up at release time.',
    analogy: 'A rally co-driver doesn’t mention the left turn after the finish line.',
    when: [
      'In pull requests: what, why, and how to test it.',
      'When you are stuck: speak up early, not on the deadline.',
    ],
    pros: [
      'Fewer misunderstandings and less duplicate work.',
      'Faster reviews and onboarding.',
    ],
    cons: [
      'Too many meetings eat the time for actual work.',
    ],
    related: [
      ['self-documenting', 'code communicates too – through its names.'],
      ['git-50-72', 'a commit message is the smallest, most frequent letter you write.'],
    ],
  },
  feedback: {
    problem: 'Something is built quietly for weeks, and only at the end does it turn out to be the wrong thing.',
    analogy: 'A GPS doesn’t wait for the destination to say you went wrong – it recalculates at every turn.',
    when: [
      'While coding: tests in watch mode, a linter in the editor.',
      'With half-done work: show it to a colleague early.',
    ],
    pros: [
      'Mistakes stay small.',
      'You learn faster.',
    ],
    cons: [
      'Too much feedback becomes noise – filter out what matters.',
    ],
    related: [
      ['red-green-refactor', 'a test is the fastest feedback.'],
      ['fail-fast', 'an early error is feedback too.'],
    ],
  },
  courage: {
    problem: 'Everyone tiptoes around the “fragile” part, so it gets worse every year.',
    analogy: 'A dentist drills when it’s needed – putting it off only makes it more expensive.',
    when: [
      'When everyone is afraid to change anything in one part.',
      'When the plan is clearly wrong: say so.',
    ],
    pros: [
      'The code stops rotting.',
      'More honest teamwork.',
    ],
    cons: [
      'Without a safety net (tests, version control) it’s risky.',
    ],
    related: [
      ['dead-code', 'deleting is courage too.'],
      ['commit-often', 'lots of small commits give you courage.'],
    ],
  },
  respect: {
    problem: 'Harsh reviews and dismissive answers make people go quiet, and mistakes stay hidden.',
    analogy: 'In a kitchen you warn someone the pan is hot – you don’t yell, you give a heads-up.',
    when: [
      'In code review: ask, suggest, explain.',
      'With beginners’ questions: there are no stupid questions.',
    ],
    pros: [
      'A safe team where people dare to ask.',
      'Better code, because more eyes look at it.',
    ],
    cons: [
      'Hiding behind “being nice” can mean important criticism goes unsaid.',
    ],
    related: [
      ['code-for-humans', 'readable code is respect for the reader.'],
      ['communication', 'respect is decided by the tone.'],
    ],
  },
  'illegal-states': {
    problem: 'Several booleans and optional fields together allow combinations that make no sense in reality.',
    analogy: 'A traffic light can’t show red and green at once – it was built that way.',
    when: [
      'For loading / success / error states.',
      'When several flags in one object can contradict each other.',
    ],
    pros: [
      'Fewer ifs and checks.',
      'Editor autocompletion gets more precise.',
    ],
    cons: [
      'A bit more typing up front.',
    ],
    related: [
      ['parse-dont-validate', 'parsing gives you the safe type; this keeps it safe.'],
      ['ssot', 'one state, one truth.'],
    ],
  },
  'parse-dont-validate': {
    problem: 'You repeat the same check in ten places, and one of them will be missed.',
    analogy: 'A cookie cutter shapes the dough once – after that you don’t measure every cookie.',
    when: [
      'For form data, URL parameters and API responses.',
      'When you would write the same check more than once.',
    ],
    pros: [
      'One place decides what is valid.',
      'The inner code gets simpler.',
    ],
    cons: [
      'More types and converter functions.',
    ],
    related: [
      ['user-input', 'parsing is the best form of distrust.'],
      ['illegal-states', 'after parsing, only valid states exist.'],
    ],
  },
  'tell-dont-ask': {
    problem: 'The same rule (is there enough money?) gets scattered wherever the object is used.',
    analogy: 'You give the taxi driver the address; you don’t ask where the steering wheel is at every turn.',
    when: [
      'When an if reads an object’s fields and then changes the same object.',
      'In business logic (cart, account, user).',
    ],
    pros: [
      'The rule is in one place.',
      'Fewer leaking internals.',
    ],
    cons: [
      'It can lead to lots of tiny methods.',
    ],
    related: [
      ['encapsulation', '“tell” only works with encapsulation.'],
      ['demeter', 'don’t reach inside – ask it to do the job.'],
    ],
  },
  encapsulation: {
    problem: 'Anyone can overwrite the internal data, so a broken state can come from anywhere.',
    analogy: 'You can’t see inside a gift box – and you don’t need to until you open it.',
    when: [
      'For the public surface of modules and components.',
      'When data may only change according to rules.',
    ],
    pros: [
      'The inside is free to change.',
      'Fewer unexpected side effects.',
    ],
    cons: [
      'Harder to look inside while debugging.',
    ],
    related: [
      ['tell-dont-ask', 'you tell an encapsulated object what to do.'],
      ['isp', 'a small, focused surface to the outside.'],
    ],
  },
  'descriptive-errors': {
    problem: '“Something went wrong.” – and nobody knows what, where, or what to do next.',
    analogy: 'A good road sign doesn’t just say “Road closed” – it shows the detour.',
    when: [
      'Every time you write a throw or a user-facing error.',
      'In validation: which field, and what is wrong with it.',
    ],
    pros: [
      'Faster debugging.',
      'Fewer support questions.',
    ],
    cons: [
      'More text to write and translate.',
    ],
    related: [
      ['read-error', 'a good error message is easy to read.'],
      ['fail-fast', 'failing fast only helps with a clear message.'],
    ],
  },
  'red-green-refactor': {
    problem: 'Tests are left for the end, then skipped, and everyone fears refactoring.',
    analogy: 'First you pin the destination on the map, then you go, then you straighten the winding route.',
    when: [
      'For pure logic (calculations, formatting, rules).',
      'When fixing a bug: first a test that reproduces it.',
    ],
    pros: [
      'Solid, tested code.',
      'You can refactor without fear.',
    ],
    cons: [
      'Feels slower at first.',
    ],
    related: [
      ['feedback', 'a test is the fastest feedback.'],
      ['courage', 'green tests give you courage.'],
    ],
  },
  'vertical-slices': {
    problem: 'The database takes weeks, then the API, and only at the end do you find the pieces don’t fit.',
    analogy: 'You serve a slice of cake, not just the bottom layer.',
    when: [
      'For a new feature that touches several layers.',
      'When you need to show something early.',
    ],
    pros: [
      'There’s always a working piece to try.',
      'Problems show up early.',
    ],
    cons: [
      'The layers are less uniform at first.',
    ],
    related: [
      ['divide-conquer', 'one slice = one small, complete step.'],
      ['gall', 'working complexity grows from working simplicity.'],
    ],
  },
  'git-50-72': {
    problem: 'git log is unreadable: long truncated titles and “fix”, “wip”, “stuff” messages.',
    analogy: 'A newspaper article has a short headline and wrapped text – not one endless line.',
    when: [
      'With every commit.',
      'Before squashing: make the final message a proper one.',
    ],
    pros: [
      'A readable history.',
      'Easier to find when something changed.',
    ],
    cons: [
      'Squeezing the point into a short title can be hard.',
    ],
    related: [
      ['commit-often', 'lots of small commits – lots of good messages.'],
      ['communication', 'a commit message is a letter to the future reader.'],
    ],
  },
  murphy: {
    problem: 'The code only handles the happy path and crashes on the first slow network or empty list.',
    analogy: 'Toast always lands butter-side down – that’s why kitchens have a cloth.',
    when: [
      'For network requests, file handling and user input.',
      'For empty, missing or very long data.',
    ],
    pros: [
      'A robust application.',
      'Fewer late-night alerts.',
    ],
    cons: [
      'More code for edge cases.',
    ],
    related: [
      ['fail-fast', 'if it breaks, let it break fast and clearly.'],
      ['user-input', 'users will be your most creative source of errors.'],
    ],
  },
  hofstadter: {
    problem: '“Two hours” becomes two days, and the night before the deadline goes with it.',
    analogy: 'An hourglass always runs slower while you watch it.',
    when: [
      'When estimating: break it into small steps and add a buffer.',
      'When planning: leave room for the unexpected.',
    ],
    pros: [
      'More realistic deadlines.',
      'Less stress.',
    ],
    cons: [
      'A buffer can get used up just because it’s there (Parkinson’s law).',
    ],
    related: [
      ['divide-conquer', 'small steps are easier to estimate.'],
      ['communication', 'if it slips, say so early.'],
    ],
  },
  postel: {
    problem: 'Inputs rejected over tiny differences (spaces, capitals, commas) and annoyed users.',
    analogy: 'The post office accepts a handwritten envelope, but delivers it with a standard label.',
    when: [
      'For user input (phone numbers, prices, dates).',
      'Between APIs: what you send should follow the format exactly.',
    ],
    pros: [
      'Friendlier forms.',
      'Stable, predictable output.',
    ],
    cons: [
      'Accepting too loosely can hide real mistakes.',
    ],
    related: [
      ['parse-dont-validate', 'accept loosely, parse strictly.'],
      ['user-input', 'being lenient doesn’t mean trusting blindly.'],
    ],
  },
  gall: {
    problem: 'You want the first version to be “proper”, with every extra, and it never ships.',
    analogy: 'A forest doesn’t appear all at once: it starts with a seedling.',
    when: [
      'When starting a new project.',
      'When the plan looks scary even for version one.',
    ],
    pros: [
      'You get a working version early.',
      'It grows based on real feedback.',
    ],
    cons: [
      'You’ll reshape parts that outgrow themselves later.',
    ],
    related: [
      ['kiss', 'start simple.'],
      ['yagni', 'the extras can wait.'],
    ],
  },
};

/*
 * Original poster memes (classic "motivational poster" form): picture, big title, one ironic sentence.
 * The pictures are in assets/js/principles-scenes.js, under the same id.
 *  - title:   the poster's title (if missing, the card's "big" label)
 *  - caption: the sentence below it
 */
window.PRINCIPLES.posters = {
  kiss: { caption: 'No engine. No app. Still flies.' },
  yagni: { caption: 'Built for traffic that never came.' },
  dry: { caption: 'One source. Everyone drinks from it.' },
  aha: { caption: 'One sign for every case. Nobody gets anywhere.' },
  'boy-scout': { title: 'Scout rule', caption: 'Leave the campsite cleaner than you found it. The code, too.' },
  'premature-optimization': { title: 'Measure first', caption: 'Strapped a rocket to the part that was never slow.' },
  srp: { title: 'SRP', caption: 'One job. Done well for a hundred years.' },
  ocp: { title: 'OCP', caption: 'Grows new branches. Never cuts the trunk.' },
  lsp: { title: 'LSP', caption: 'Technically a bird. Will still break your code.' },
  isp: { title: 'ISP', caption: 'You needed one button. You got eighty.' },
  dip: { title: 'DIP', caption: 'Plug into the socket, not the power plant.' },
  soc: { caption: 'Sky, sea, sand. Each one minds its own business.' },
  composition: { caption: 'Small pieces, stacked. Nobody inherited anything.' },
  demeter: { caption: 'The longer the chain, the deeper you sink.' },
  pola: { caption: 'If it says push, it shouldn’t need a pull.' },
  ssot: { caption: 'One clock tells the time. Two start an argument.' },
  'fail-fast': { caption: 'Ignore the tip now. Meet the rest of it later.' },
  convention: { caption: 'Everyone drives on the same side. No meeting required.' },
  'progressive-enhancement': { title: 'Progressive', caption: 'A broken escalator is still a staircase.' },
  'mobile-first': { caption: 'Everything that matters, in a very small pot.' },
  immutability: { title: 'Immutable', caption: 'Not modified in 100 million years. Still perfectly readable.' },
  'pure-functions': { title: 'Purity', caption: 'Same input, same reflection. Every single time.' },
  'magic-numbers': { caption: '42 is the answer. Nobody remembers the question.' },
  'self-documenting': { title: 'Clarity', caption: 'A label on the jar. No need to open it to know what’s inside.' },
  'early-return': { caption: 'Not on the list? You turn back at the door. Not on the dance floor.' },
  'dead-code': { caption: 'Commented out since 2019. Just in case.' },
  'rubber-duck': { caption: 'Explain it line by line. The duck already knows.' },
  'user-input': { title: 'Trust', caption: 'Someone typed “eighteen” in the age field. And an emoji.' },
  gigo: { caption: 'The machine worked perfectly. The input didn’t.' },
  'divide-conquer': { title: 'Small steps', caption: 'The summit is 4,000 steps away. Each one is easy.' },
  'no-copy-paste': { title: 'Copy-paste', caption: 'It worked. Nobody knew why. Now nobody knows why it doesn’t.' },
  'commit-often': { title: 'Save point', caption: 'Save before the boss fight. Always.' },
  'read-error': { title: 'Attention', caption: 'That light has been on for three weeks. Probably nothing.' },
  'code-for-humans': { title: 'Readability', caption: 'Today you get it. In six months it’s a stranger’s code.' },
  communication: { title: 'Communication', caption: 'The bug was found on day one. Nobody mentioned it.' },
  feedback: { title: 'Feedback', caption: 'Everything you throw comes back. Better to see it coming.' },
  courage: { title: 'Courage', caption: 'Deleted 2,000 lines. Best commit of the year.' },
  respect: { title: 'Respect', caption: 'Review the code, not the person who wrote it.' },
  'illegal-states': { title: 'Illegal states', caption: 'Red and green at once. The type system saw it coming.' },
  'parse-dont-validate': { title: 'Parse', caption: 'Shape it once. Every cookie after that is a star.' },
  'tell-dont-ask': { title: 'Tell', caption: 'Don’t ask the oven how it’s doing every minute. Set the timer.' },
  encapsulation: { title: 'Encapsulation', caption: 'What’s inside is nobody’s business. Until the birthday.' },
  'descriptive-errors': { title: 'Clear errors', caption: 'Not just “Error”. What, where, and which way to go.' },
  'red-green-refactor': { title: 'TDD', caption: 'Fail on purpose. Pass for real. Then make it pretty.' },
  'vertical-slices': { title: 'Slices', caption: 'Nobody wants just the bottom layer. Cut a slice of everything.' },
  'git-50-72': { title: '50/72', caption: 'Fifty for the title. Seventy-two for the story.' },
  murphy: { caption: 'It will land butter-side down. Write the error handler first.' },
  hofstadter: { caption: 'It takes longer than you think. Even after you allowed for that.' },
  postel: { caption: 'Accept the crumpled letters. Send out neat ones.' },
  gall: { caption: 'Every working forest started as one seedling that worked.' },
};

/*
 * Order within the groups (the wheel, the sidebar and the paging follow it too).
 * Anything not on the list comes after them, in its position in the cards array.
 */
window.PRINCIPLES.order = [
  'kiss', 'dry', 'yagni', 'boy-scout', 'magic-numbers', 'self-documenting', 'early-return', 'aha', 'dead-code',
  'premature-optimization', 'rubber-duck', 'user-input', 'fail-fast', 'descriptive-errors', 'gigo', 'divide-conquer',
  'no-copy-paste', 'commit-often', 'git-50-72', 'read-error', 'code-for-humans', 'red-green-refactor', 'vertical-slices',
  'communication', 'feedback', 'courage', 'respect',
  'murphy', 'hofstadter', 'postel', 'gall',
];
