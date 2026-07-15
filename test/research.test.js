'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

function freshApp() {
  const app = loadApp();
  // The page calls research() on load; clear any resulting notice/fetch state.
  app.fetchCalls.length = 0;
  app.document.getElementById('notice').classList.remove('show');
  app.document.getElementById('notice').textContent = '';
  return app;
}

test('research: rejects input that is not owner/repository', async () => {
  const app = freshApp();
  await app.research('not-a-repo');
  const notice = app.document.getElementById('notice');
  assert.match(notice.className, /show/);
  assert.match(notice.textContent, /owner\/repository/);
  assert.equal(app.fetchCalls.length, 0, 'invalid input must not trigger a network call');
});

test('research: accepts a bare owner/repo and attempts to fetch it', async () => {
  const app = freshApp();
  await app.research('acme/widget');
  assert.equal(app.fetchCalls.length, 4, 'fetches repo, languages, commits and releases');
  assert.match(app.fetchCalls[0][0], /\/repos\/acme\/widget$/);
});

test('research: normalizes a full github.com URL before fetching', async () => {
  const app = freshApp();
  await app.research('https://github.com/acme/widget/');
  assert.match(app.fetchCalls[0][0], /\/repos\/acme\/widget$/);
  assert.doesNotMatch(app.fetchCalls[0][0], /github\.com\/acme/);
});

test('research: surfaces a friendly error when the network fails', async () => {
  const app = freshApp();
  await app.research('acme/widget');
  const notice = app.document.getElementById('notice');
  assert.match(notice.className, /show/);
  assert.match(notice.textContent, /Could not read this repository/);
  assert.equal(app.document.getElementById('loading').className.includes('show'), false);
});

test('research: demo mode renders the offline fallback without any network call', async () => {
  const app = freshApp();
  await app.research('PostHog/posthog', true);
  assert.equal(app.fetchCalls.length, 0);
  assert.equal(app.document.getElementById('repo-name').textContent, 'PostHog/posthog');
  assert.equal(app.document.getElementById('brief').style.display, 'block');
});
