import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDate } from '../src/utils/formatDate.js';

test('formats ISO dates as day/month/year', () => {
  assert.equal(formatDate('2026-11-02'), '02/11/2026');
});

test('returns an empty string when no date is provided', () => {
  assert.equal(formatDate(''), '');
});
