/*
 * Snippet runner: runs the code and the example on a card (or in the code window) in a separate Web Worker,
 * so broken code (e.g. an infinite loop) cannot freeze the page.
 *
 *  - steps(example):                 steps from the example text: { expr, expected }
 *                                    (the expected value is the trailing // comment, or the next // line)
 *  - run(code, steps):               runs it and returns the results as text
 *  - stepMatches(result, step, logs): whether the received value (or the lines logged to the console) matches the expected one
 */
(() => {
  'use strict';

  /* ---------- splitting the example into steps ---------- */

  /** The code part of a line and the comment after // (a // inside a string does not count). */
  function codeSplit(line) {
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quote) {
        if (c === '\\') i++;
        else if (c === quote) quote = null;
        continue;
      }
      if (c === "'" || c === '"' || c === '`') quote = c;
      else if (c === '/' && line[i + 1] === '/') return [line.slice(0, i), line.slice(i + 2).trim()];
    }
    return [line, null];
  }

  /** Number of open brackets (outside strings), and whether we are inside a `...` string. */
  function openState(text) {
    let depth = 0;
    let quote = null;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quote) {
        if (c === '\\') i++;
        else if (c === quote) quote = null;
        continue;
      }
      if (c === "'" || c === '"' || c === '`') quote = c;
      else if ('([{'.includes(c)) depth++;
      else if (')]}'.includes(c)) depth--;
    }
    return { depth, inTemplate: quote === '`' };
  }

  function steps(example) {
    const out = [];
    let buffer = '';
    let bufferExpected = null;
    for (const raw of String(example || '').split('\n')) {
      const line = raw.replace(/\s+$/, '');
      if (!buffer && /^\s*\/\//.test(line)) {
        // comment only: the expected value of the previous step (or its continuation)
        const text = line.replace(/^\s*\/\/\s?/, '').trim();
        const last = out[out.length - 1];
        if (last && text) {
          if (last.expected == null) {
            last.expected = text;
            last.fromNextLine = true;
          } else if (last.fromNextLine) last.expected += ` ${text}`;
        }
        continue;
      }
      const [code, comment] = codeSplit(line);
      buffer += (buffer ? '\n' : '') + code;
      if (comment) bufferExpected = comment;
      const state = openState(buffer);
      if (state.depth > 0 || state.inTemplate) continue;
      const expr = buffer.trim().replace(/;+\s*$/, '');
      if (expr) out.push({ expr, expected: bufferExpected });
      buffer = '';
      bufferExpected = null;
    }
    if (buffer.trim()) out.push({ expr: buffer.trim().replace(/;+\s*$/, ''), expected: bufferExpected });
    return out;
  }

  /* ---------- value to text (runs in the worker) ---------- */

  function fmt(value, depth = 0) {
    const type = typeof value;
    if (type === 'string') return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
    if (type === 'function') return `[Function${value.name ? ` ${value.name}` : ''}]`;
    if (type === 'bigint') return `${value}n`;
    if (type === 'symbol') return value.toString();
    if (value === undefined) return 'undefined';
    if (value === null || type !== 'object') return Object.is(value, -0) ? '-0' : String(value);
    if (depth > 4) return Array.isArray(value) ? '[…]' : '{…}';
    if (Array.isArray(value)) return `[${value.map((item) => fmt(item, depth + 1)).join(', ')}]`;
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? 'Invalid Date' : `Date(${value.toISOString()})`;
    if (value instanceof RegExp) return String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (value instanceof Map) return `Map(${value.size}) { ${[...value].map(([k, v]) => `${fmt(k, depth + 1)} => ${fmt(v, depth + 1)}`).join(', ')} }`;
    if (value instanceof Set) return `Set(${value.size}) { ${[...value].map((v) => fmt(v, depth + 1)).join(', ')} }`;
    if (typeof value.then === 'function') return 'Promise';
    const entries = Object.entries(value);
    if (!entries.length) return '{}';
    // numeric and plain-name keys without quotes, as the examples write them
    return `{ ${entries.map(([k, v]) => `${/^(?:[A-Za-z_$][\w$]*|\d+)$/.test(k) ? k : `'${k}'`}: ${fmt(v, depth + 1)}`).join(', ')} }`;
  }

  /*
   * The runner function: the snippet's code followed by the steps, in one shared function body.
   * The direct eval sees the snippet's declarations, and the example's vars are seen by the following steps.
   * __logStep marks which step a line written to the console belongs to.
   */
  const BODY_TAIL = [
    ';const __out = [];',
    'for (let __i = 0; __i < __exprs.length; __i++) {',
    '  globalThis.__logStep = __i;',
    '  try { __out.push({ ok: true, value: eval(__exprs[__i]) }); }',
    '  catch (__err) { __out.push({ ok: false, error: String((__err && __err.message) || __err) }); }',
    '}',
    'return __out;',
  ].join('\n');

  function buildRunner(code) {
    // eslint-disable-next-line no-new-func
    return new Function('__exprs', `${code}\n${BODY_TAIL}`);
  }

  /** The part that runs in the worker (passed into the Blob as text). */
  function workerMain() {
    const PENDING = 'did not settle';
    const timeoutAfter = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error(PENDING)), ms));
    self.onmessage = async (event) => {
      const { id, code, exprs } = event.data;
      const logs = [];
      const log = (...args) => {
        const step = globalThis.__logStep || 0;
        (logs[step] = logs[step] || []).push(args.map((a) => (typeof a === 'string' ? a : fmt(a))).join(' '));
      };
      console.log = log;
      console.info = log;
      console.warn = log;
      console.error = log;
      console.debug = log;
      let results;
      try {
        results = buildRunner(code)(exprs);
      } catch (error) {
        results = exprs.map(() => ({ ok: false, error: String((error && error.message) || error) }));
      }
      for (const result of results) {
        if (result.ok && result.value && typeof result.value.then === 'function') {
          try {
            result.value = await Promise.race([result.value, timeoutAfter(1500)]);
            result.async = true;
          } catch (error) {
            if (String(error && error.message) === PENDING) result.pending = true;
            else {
              result.ok = false;
              result.error = String((error && error.message) || error);
            }
          }
        }
        if (result.ok) result.value = result.pending ? 'Promise { <pending> }' : fmt(result.value);
      }
      // let delayed (setTimeout) console lines arrive too
      await new Promise((resolve) => setTimeout(resolve, 30));
      self.postMessage({ id, results, logs });
    };
  }

  /* ---------- managing the worker (browser only) ---------- */

  let worker = null;
  let seq = 0;
  const pending = new Map();

  function getWorker() {
    if (worker) return worker;
    const source = [fmt.toString(), `const BODY_TAIL = ${JSON.stringify(BODY_TAIL)};`, buildRunner.toString(), `(${workerMain.toString()})();`].join('\n');
    const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = (event) => {
      const done = pending.get(event.data.id);
      if (done) {
        pending.delete(event.data.id);
        done(event.data);
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      for (const [, done] of pending) done({ fatal: event.message || 'Error' });
      pending.clear();
    };
    return worker;
  }

  /** Run; on an infinite loop we terminate the worker and start a new one next time. */
  function run(code, list, { timeout = 3000 } = {}) {
    const w = getWorker();
    const id = ++seq;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        w.terminate();
        if (worker === w) worker = null;
        resolve({ timeout: true });
      }, timeout);
      pending.set(id, (data) => {
        clearTimeout(timer);
        resolve(data);
      });
      // the example's const / let variables become var, so the following steps can see them
      w.postMessage({ id, code, exprs: list.map((step) => step.expr.replace(/^(const|let)\s/, 'var ')) });
    });
  }

  /* ---------- comparing with the expected value ---------- */

  const norm = (text) => String(text)
    .replace(/\s+/g, '')
    .replace(/"/g, "'")
    .replace(/,(?=[\]}])/g, '')
    .replace(/;$/, '');
  const unquote = (text) => text.replace(/^'(.*)'$/, '$1');

  function matches(actual, expected) {
    if (expected == null || actual == null) return false;
    const a = norm(actual);
    // an explanation after the expected value does not count: "true (Saturday)", "x | comment"
    const candidates = [expected, expected.replace(/\s*\|.*$/, ''), expected.replace(/\s*\([^()]*\)\s*$/, '')]
      .map(norm)
      .filter(Boolean);
    for (const e of candidates) {
      if (a === e || unquote(a) === unquote(e)) return true;
      // ~1.5708: it is enough to match to that many decimal places
      const approx = e.match(/^~(-?\d+(?:\.(\d+))?)$/);
      if (approx && a !== '' && Number.isFinite(Number(a))) {
        const digits = (approx[2] || '').length;
        if (Number(a).toFixed(digits) === Number(approx[1]).toFixed(digits)) return true;
      }
    }
    return false;
  }

  /** Whether a step's result matches: its value, or if that does not, the lines it logged to the console. */
  function stepMatches(result, step, logs) {
    if (!result || !result.ok || step.expected == null) return false;
    if (matches(result.value, step.expected)) return true;
    if (logs && logs.length) {
      const strip = (text) => norm(text).replace(/'/g, '');
      return strip(logs.join(',')) === strip(step.expected) || strip(logs.join('')) === strip(step.expected);
    }
    return false;
  }

  const api = { steps, run, matches, stepMatches, fmt, buildRunner };
  if (typeof window !== 'undefined') window.SnippetRunner = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
