'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const { buildBrief } = loadApp();

const daysAgo = n => new Date(Date.now() - n * 86400000).toISOString();
const commitsAt = (...offsets) => offsets.map(d => ({ commit: { author: { date: daysAgo(d) } } }));

function repo(overrides = {}) {
  return {
    full_name: 'acme/widget',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    pushed_at: daysAgo(400),
    updated_at: daysAgo(400),
    ...overrides,
  };
}

test('buildBrief: counts only commits within the last 30 days', () => {
  const b = buildBrief(repo(), { Python: 1 }, commitsAt(1, 10, 29, 31, 200), []);
  assert.equal(b.recentCommitCount, 3);
});

test('buildBrief: weak evidence yields a "no strong hypothesis" brief', () => {
  const b = buildBrief(
    repo({ stargazers_count: 5, forks_count: 2, pushed_at: daysAgo(400) }),
    { Python: 1 },
    [],
    []
  );
  assert.equal(b.weak, true);
  assert.equal(b.isActive, false);
  assert.equal(b.workflow.name, 'No strong workflow hypothesis yet');
  assert.match(b.persona, /Do not select a persona/);
  assert.match(b.email, /No email draft recommended/);
  assert.match(b.reason, /too weak/);
});

test('buildBrief: active recency comes from a recent push even with no commits', () => {
  const b = buildBrief(
    repo({ stargazers_count: 5, forks_count: 2, pushed_at: daysAgo(3) }),
    { Python: 1 },
    [],
    []
  );
  assert.equal(b.isActive, true);
  assert.equal(b.weak, false);
});

test('buildBrief: active recency comes from >=5 recent commits even with an old push', () => {
  const b = buildBrief(
    repo({ stargazers_count: 5, forks_count: 2, pushed_at: daysAgo(400) }),
    { Python: 1 },
    commitsAt(1, 2, 3, 4, 5),
    []
  );
  assert.equal(b.recentCommitCount, 5);
  assert.equal(b.isActive, true);
});

test('buildBrief: active + complex selects the DeepWiki + Ask Devin workflow', () => {
  const b = buildBrief(
    repo({ stargazers_count: 5000, forks_count: 300, pushed_at: daysAgo(2) }),
    { Python: 100, TypeScript: 50, Rust: 10 },
    commitsAt(1, 2, 3, 4, 5, 6),
    []
  );
  assert.equal(b.complex, true);
  assert.equal(b.isActive, true);
  assert.equal(b.workflow.name, 'DeepWiki + Ask Devin');
  assert.match(b.question, /acme\/widget/);
  assert.match(b.email, /acme\/widget/);
});

test('buildBrief: complexity can be driven purely by language count', () => {
  const b = buildBrief(
    repo({ stargazers_count: 10, forks_count: 5, pushed_at: daysAgo(2) }),
    { Python: 1, Go: 1, Rust: 1 },
    [],
    []
  );
  assert.equal(b.complex, true);
});

test('buildBrief: active but not complex selects the Devin Cloud workflow', () => {
  const b = buildBrief(
    repo({ stargazers_count: 40, forks_count: 5, pushed_at: daysAgo(2) }),
    { Python: 1 },
    [],
    []
  );
  assert.equal(b.complex, false);
  assert.equal(b.isActive, true);
  assert.equal(b.weak, false);
  assert.equal(b.workflow.name, 'Devin Cloud for bounded delivery work');
});

test('buildBrief: a recent release is reflected in the Cloud workflow copy and email', () => {
  const withRelease = buildBrief(
    repo({ stargazers_count: 40, forks_count: 5, pushed_at: daysAgo(2) }),
    { Python: 1 },
    [],
    [{ published_at: daysAgo(7) }]
  );
  assert.match(withRelease.workflow.why, /recent release cadence/);
  assert.match(withRelease.email, /alongside a recent release/);

  const withoutRelease = buildBrief(
    repo({ stargazers_count: 40, forks_count: 5, pushed_at: daysAgo(2) }),
    { Python: 1 },
    [],
    []
  );
  assert.doesNotMatch(withoutRelease.workflow.why, /recent release cadence/);
});

test('buildBrief: tolerates missing languages/commits/releases arguments', () => {
  const b = buildBrief(repo({ pushed_at: daysAgo(2), stargazers_count: 40 }));
  assert.equal(b.recentCommitCount, 0);
  assert.equal(typeof b.workflow.name, 'string');
});
