import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSiteModule } from '../lib/load-site-module.mjs';

const site = loadSiteModule('src/data/volleyball.ts');
const rates = loadSiteModule('src/lib/volleyball/secret-event.ts');
const { comparisonStyles } = loadSiteModule('src/data/style-comparison.ts');
const { getStyleRollStatus, rerollStyles } = loadSiteModule('src/lib/volleyball/style-roll-status.ts');
const { spinBudgetHref, readSpinBudgetParams } = loadSiteModule('src/lib/volleyball/spin-budget-params.ts');
const { readSavedRerollPlans, resumeRerollPlan } = loadSiteModule('src/lib/volleyball/reroll-plans.ts');
const { codeRewardTotals } = loadSiteModule('src/data/codes-automation.ts');

test('Update 98 retains official code rewards and older codes without inventing expirations', () => {
  assert.ok(site.updates.some(update => update.slug === 'update-98'));
  const batch = site.activeCodes.filter(code => ['UPDATE_98', 'KORUTO', 'HIGH_NOON'].includes(code.code));
  assert.deepEqual(batch.map(code => code.code).sort(), ['UPDATE_98', 'KORUTO', 'HIGH_NOON'].sort());
  assert.deepEqual(codeRewardTotals(batch), { styleSpins: 10, abilitySpins: 5 });
  for (const code of ['UPDATE_97', 'LUCKYTURKEY']) assert.ok(site.activeCodes.some(entry => entry.code === code));
});

test('the corrected Thanksgiving schedule and new 48-hour event use exact start/end boundaries', () => {
  for (const [time, event] of [
    ['2026-11-26T05:00:00Z', false],
    ['2026-11-26T11:59:59Z', false],
    ['2026-11-26T12:00:00Z', true],
    ['2026-11-27T11:59:59Z', true],
    ['2026-11-27T12:00:00Z', false],
    ['2026-11-28T16:29:59Z', false],
    ['2026-11-28T16:30:00Z', true],
    ['2026-11-30T16:29:59Z', true],
    ['2026-11-30T16:30:00Z', false],
  ]) assert.equal(rates.usesSecretEventRates('auto', Date.parse(time)), event, time);
  assert.equal(rates.LATEST_SECRET_EVENT_WINDOWS.length, 1);
  const current = rates.LATEST_SECRET_EVENT_WINDOWS[0];
  assert.equal(Date.parse(current.endsAt) - Date.parse(current.startsAt), 48 * 3600000);
  assert.notEqual(rates.getSecretRatePeriod(Date.parse('2026-11-26T13:00:00Z')), rates.getSecretRatePeriod(Date.parse('2026-11-28T17:00:00Z')));
});

test('Koruto is a guide-backed comparison and planning target with no invented grade or score', () => {
  const entries = comparisonStyles.filter(style => style.slug === 'koruto');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].rarity, 'Secret');
  assert.equal(entries[0].tier, null);
  assert.equal(entries[0].scores, null);
  assert.equal(entries[0].href, '/styles/koruto');
  assert.ok(rerollStyles.some(style => style.slug === 'koruto'));
  const end = Date.parse('2026-12-12T16:30:00Z');
  assert.equal(getStyleRollStatus('koruto', end - 1).kind, 'return-window');
  assert.equal(getStyleRollStatus('koruto', end).kind, 'window-ended');
  assert.match(getStyleRollStatus('koruto', end).text, /availability window ended December 12, 2026 at 11:30 AM ET/);
  assert.equal(getStyleRollStatus('riku', end).kind, 'out-of-rotation');
});

test('Koruto handoffs and saved plans preserve the target while requiring fresh pool and slot checks', () => {
  const href = spinBudgetHref(37, 'auto', 'koruto');
  const query = Object.fromEntries(new URL(href, 'https://example.com').searchParams);
  assert.deepEqual(readSpinBudgetParams(query), { spins: 37, mode: 'auto', pool: 'style', style: { slug: 'koruto', name: 'Koruto' } });
  const plan = { id: '1795885000000', keep: true, slots: 'yes', available: 'yes', spins: 37, target: 'Secret', event: true, styleSlug: 'koruto', ratePeriod: 'update-98-weekend' };
  assert.deepEqual(readSavedRerollPlans([plan]), [plan]);
  assert.deepEqual(resumeRerollPlan(plan), { keep: true, spins: 37, rarity: 'Secret', styleSlug: 'koruto', slots: 'unsure', available: 'unsure', mode: 'auto' });
});
