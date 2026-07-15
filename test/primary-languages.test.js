'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const { primaryLanguages } = loadApp();

test('primaryLanguages: returns empty string when there are no languages', () => {
  assert.equal(primaryLanguages({}), '');
  assert.equal(primaryLanguages(null), '');
  assert.equal(primaryLanguages(undefined), '');
});

test('primaryLanguages: computes a single language as 100%', () => {
  assert.equal(primaryLanguages({ Python: 1234 }), 'Python 100%');
});

test('primaryLanguages: sorts by byte count descending', () => {
  assert.equal(
    primaryLanguages({ JavaScript: 10, TypeScript: 60, CSS: 30 }),
    'TypeScript 60% · CSS 30% · JavaScript 10%'
  );
});

test('primaryLanguages: keeps only the top three languages', () => {
  const result = primaryLanguages({ A: 50, B: 40, C: 30, D: 20, E: 10 });
  assert.equal(result.split(' · ').length, 3);
  assert.equal(result, 'A 33% · B 27% · C 20%');
});

test('primaryLanguages: rounds each percentage to a whole number', () => {
  assert.equal(primaryLanguages({ X: 1, Y: 2 }), 'Y 67% · X 33%');
});
