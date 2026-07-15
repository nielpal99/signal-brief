'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const daysAgo = n => new Date(Date.now() - n * 86400000).toISOString();

function fullRepo(overrides = {}) {
  return {
    full_name: 'acme/widget',
    html_url: 'https://github.com/acme/widget',
    description: 'A test widget.',
    language: 'Python',
    stargazers_count: 5000,
    forks_count: 300,
    open_issues_count: 12,
    pushed_at: daysAgo(2),
    updated_at: daysAgo(2),
    ...overrides,
  };
}

test('render: populates the brief and reveals it', () => {
  const app = loadApp();
  const { document, render } = app;
  render(fullRepo(), { Python: 100, TypeScript: 50, Rust: 10 }, [], [{ published_at: daysAgo(7) }]);

  assert.equal(document.getElementById('repo-name').textContent, 'acme/widget');
  assert.equal(document.getElementById('repo-description').textContent, 'A test widget.');
  assert.equal(document.getElementById('brief').style.display, 'block');
  assert.equal(document.querySelectorAll('#facts .fact').length, 6);
  assert.ok(document.getElementById('workflow-name').textContent.length > 0);
  assert.equal(app.window.currentBrief.workflow.name, 'DeepWiki + Ask Devin');
});

test('render: falls back to a placeholder description when none is provided', () => {
  const { document, render } = loadApp();
  render(fullRepo({ description: '' }), { Python: 1 }, [], []);
  assert.equal(
    document.getElementById('repo-description').textContent,
    'No public repository description available.'
  );
});

test('render: includes a release signal only when a release exists', () => {
  const { document, render } = loadApp();

  render(fullRepo(), { Python: 1 }, [], [{ published_at: daysAgo(7) }]);
  const withRelease = document.getElementById('signals').textContent;
  assert.match(withRelease, /Release signal/);

  render(fullRepo(), { Python: 1 }, [], []);
  const withoutRelease = document.getElementById('signals').textContent;
  assert.doesNotMatch(withoutRelease, /Release signal/);
});

test('render: escapes the source URL so injected markup cannot become real elements', () => {
  const { document, render } = loadApp();
  render(fullRepo({ html_url: 'https://github.com/acme/"><img src=x onerror=alert(1)>' }), { Python: 1 }, [], []);
  const source = document.getElementById('source');
  // The payload must stay trapped inside the href attribute value, never
  // parsed into a live <img> element that could execute.
  assert.equal(source.querySelectorAll('img').length, 0);
  assert.equal(source.querySelectorAll('a').length, 1);
});

test('render: weak evidence marks the decision card as "no"', () => {
  const { document, render } = loadApp();
  render(
    fullRepo({ stargazers_count: 5, forks_count: 2, pushed_at: daysAgo(400), updated_at: daysAgo(400) }),
    { Python: 1 },
    [],
    []
  );
  const decision = document.getElementById('decision');
  assert.match(decision.className, /\bno\b/);
  assert.match(decision.textContent, /Do not send yet/);
});
