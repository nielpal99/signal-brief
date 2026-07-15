'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const app = loadApp();
const { fmt, age, escapeHtml } = app;

test('fmt: renders small numbers in standard notation', () => {
  assert.equal(fmt(0), '0');
  assert.equal(fmt(42), '42');
  assert.equal(fmt(9999), '9,999');
});

test('fmt: switches to compact notation above 9,999', () => {
  assert.equal(fmt(10000), '10K');
  assert.equal(fmt(35542), '35.5K');
  assert.equal(fmt(2970000), '3M');
});

test('fmt: coerces null/undefined/NaN to 0', () => {
  assert.equal(fmt(null), '0');
  assert.equal(fmt(undefined), '0');
  assert.equal(fmt(NaN), '0');
});

test('age: reports "today" for the current instant', () => {
  assert.equal(age(new Date().toISOString()), 'today');
});

test('age: reports singular "1 day ago"', () => {
  assert.equal(age(new Date(Date.now() - 1 * 86400000).toISOString()), '1 day ago');
});

test('age: reports plural days', () => {
  assert.equal(age(new Date(Date.now() - 5 * 86400000).toISOString()), '5 days ago');
});

test('age: clamps future dates to "today" (never negative)', () => {
  assert.equal(age(new Date(Date.now() + 10 * 86400000).toISOString()), 'today');
});

test('escapeHtml: escapes all five HTML-sensitive characters', () => {
  assert.equal(escapeHtml('&'), '&amp;');
  assert.equal(escapeHtml('<'), '&lt;');
  assert.equal(escapeHtml('>'), '&gt;');
  assert.equal(escapeHtml("'"), '&#039;');
  assert.equal(escapeHtml('"'), '&quot;');
});

test('escapeHtml: neutralizes a script-injection attempt', () => {
  assert.equal(
    escapeHtml('<script>alert("x")</script>'),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
  );
});

test('escapeHtml: coerces null/undefined to empty string', () => {
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
});
