'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const INDEX_PATH = path.join(__dirname, '..', '..', 'index.html');

/**
 * Loads the real, unmodified index.html into a JSDOM environment, evaluates the
 * page's inline script, and returns the internal functions plus the live
 * document so tests can exercise the actual shipped code.
 *
 * The inline script is evaluated in the window scope via a single `eval` call.
 * `function` declarations (buildBrief, primaryLanguages, render, research,
 * showError) become window properties, while `const` helpers (fmt, age,
 * escapeHtml, $) stay in the eval scope. We append an export statement to that
 * same eval so both kinds of binding are captured without touching index.html.
 */
function loadApp() {
  const html = fs.readFileSync(INDEX_PATH, 'utf8');
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!scriptMatch) {
    throw new Error('Could not find an inline <script> block in index.html');
  }
  const scriptSource = scriptMatch[1];

  const dom = new JSDOM(html, {
    url: 'https://example.test/',
    runScripts: 'outside-only',
  });
  const { window } = dom;

  // The inline script calls research() on load (and copy handlers use the
  // clipboard); stub the browser APIs so evaluation stays offline/deterministic.
  const fetchCalls = [];
  window.fetch = (...args) => {
    fetchCalls.push(args);
    return Promise.reject(new Error('network disabled in tests'));
  };
  const clipboardWrites = [];
  window.navigator.clipboard = {
    writeText: value => {
      clipboardWrites.push(value);
      return Promise.resolve();
    },
  };

  const exportKeys = ['fmt', 'age', 'escapeHtml', 'primaryLanguages', 'buildBrief', 'render', 'research', 'showError'];
  const appendix = `\n;window.__signalBriefExports = { ${exportKeys.join(', ')} };`;
  window.eval(scriptSource + appendix);

  return {
    dom,
    window,
    document: window.document,
    fetchCalls,
    clipboardWrites,
    ...window.__signalBriefExports,
  };
}

module.exports = { loadApp, INDEX_PATH };
