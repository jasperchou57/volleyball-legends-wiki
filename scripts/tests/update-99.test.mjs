import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSiteModule } from '../lib/load-site-module.mjs';

const site = loadSiteModule('src/data/volleyball.ts');
const rates = loadSiteModule('src/lib/volleyball/secret-event.ts');
const { getStyleRollStatus, rerollStyles } = loadSiteModule('src/lib/volleyball/style-roll-status.ts');
const { readSpinBudgetParams, spinBudgetHref } = loadSiteModule('src/lib/volleyball/spin-budget-params.ts');
const { readSavedRerollPlans, resumeRerollPlan } = loadSiteModule('src/lib/volleyball/reroll-plans.ts');
const { newestCodeBatch, codeRewardTotals } = loadSiteModule('src/data/codes-automation.ts');
const { buildSearchIndex } = loadSiteModule('src/data/search-index.ts');
const { comparisonStyles, styleGuideHref, comparisonPair, comparisonHref } = loadSiteModule('src/data/style-comparison.ts');

test('every advisor target resolves to the same style in comparison without a duplicate opponent', () => {
  for (const style of rerollStyles) {
    const pair = comparisonPair(style.slug, undefined);
    const url = new URL(comparisonHref(pair), 'https://example.com');
    assert.equal(url.searchParams.get('a'), style.slug);
    assert.notEqual(pair.a, pair.b);
    assert.ok(comparisonStyles.some(entry => entry.slug === pair.b));
    assert.deepEqual([...url.searchParams.keys()].sort(), ['a', 'b']);
  }
});

test('Update 99 exposes the exact new rewards while retaining earlier announcement records', () => {
  assert.ok(site.updates.some(row => row.slug === 'update-99'));
  const batch = site.activeCodes.filter(row => ['UPDATE_99','SEASON_21','LET_IT_SNOW'].includes(row.code));
  assert.deepEqual(batch.map(row => [row.code, row.reward]).sort(), [
    ['UPDATE_99', '5 Lucky Style Spins'],
    ['SEASON_21', '5 Lucky Style Spins'],
    ['LET_IT_SNOW', '5 Lucky Ability Spins'],
  ].sort());
  assert.deepEqual(codeRewardTotals(batch), { styleSpins: 10, abilitySpins: 5 });
  for (const code of ['UPDATE_98', 'KORUTO', 'HIGH_NOON', 'LUCKYTURKEY']) {
    assert.ok(site.activeCodes.some(row => row.code === code), code);
  }
});

test('automatic rates change at the official Update 99 boundaries and comparison modes remain independent', () => {
  for (const [time, boosted] of [
    ['2026-12-05T16:29:59Z', false],
    ['2026-12-05T16:30:00Z', true],
    ['2026-12-07T16:29:59Z', true],
    ['2026-12-07T16:30:00Z', false],
  ]) assert.equal(rates.usesSecretEventRates('auto', Date.parse(time)), boosted, time);
  assert.ok(rates.SECRET_EVENT_WINDOWS.some(event => event.id === 'update-99-weekend'));
  assert.equal(rates.usesSecretEventRates('baseline', Date.parse('2026-12-06T00:00:00Z')), false);
  assert.equal(rates.usesSecretEventRates('event', Date.parse('2026-12-08T00:00:00Z')), true);
  assert.notEqual(
    rates.getSecretRatePeriod(Date.parse('2026-11-29T00:00:00Z')),
    rates.getSecretRatePeriod(Date.parse('2026-12-06T00:00:00Z')),
  );
});

test('Feiko has its own official deadline without extending earlier style windows', () => {
  const end = Date.parse('2026-12-19T16:30:00Z');
  assert.equal(getStyleRollStatus('feiko', end - 1).kind, 'return-window');
  assert.equal(getStyleRollStatus('feiko', end).kind, 'window-ended');
  assert.equal(getStyleRollStatus('yogan', Date.parse('2026-12-06T00:00:00Z')).kind, 'window-ended');
  assert.equal(getStyleRollStatus('koruto', Date.parse('2026-12-06T00:00:00Z')).kind, 'return-window');
  assert.equal(getStyleRollStatus('koruto', Date.parse('2026-12-12T16:30:00Z')).kind, 'window-ended');
  assert.equal(getStyleRollStatus('riku', Date.parse('2026-12-06T00:00:00Z')).kind, 'out-of-rotation');
});

test('Feiko survives budget handoff and saved-plan resume without carrying old confirmations', () => {
  const href = spinBudgetHref(37, 'auto', 'feiko');
  const query = Object.fromEntries(new URL(href, 'https://example.com').searchParams);
  assert.deepEqual(readSpinBudgetParams(query), {
    spins: 37, mode: 'auto', pool: 'style', style: { slug: 'feiko', name: 'Feiko' },
  });
  const oldPlan = {
    id: '1795885000000', keep: true, slots: 'yes', available: 'yes', spins: 37,
    target: 'Secret', event: true, styleSlug: 'koruto', ratePeriod: 'update-98-weekend',
  };
  const feikoPlan = { ...oldPlan, id: '1796500000000', styleSlug: 'feiko', ratePeriod: 'update-99-weekend' };
  assert.deepEqual(readSavedRerollPlans([feikoPlan, oldPlan]), [feikoPlan, oldPlan]);
  assert.deepEqual(resumeRerollPlan(feikoPlan), {
    keep: true, spins: 37, rarity: 'Secret', styleSlug: 'feiko',
    slots: 'unsure', available: 'unsure', mode: 'auto',
  });
});

test('search covers every directory style and its aliases without duplicate page titles', () => {
  const index = buildSearchIndex();
  for (const style of comparisonStyles) assert.ok(index.some(result => result.type === 'Style' && result.title === style.name), style.slug);
  assert.equal(new Set(index.map(result => result.href+'\0'+result.title)).size, index.length);
  assert.ok(index.find(result => result.title === 'Timeskip Okazu').keywords.includes('TSO'));
  assert.ok(index.find(result => result.title === 'Hakka').href.includes('a=hakka'));
  assert.ok(!index.find(result => result.title === 'Feiko').summary.includes('Tier A'));
  for (const style of site.featuredStyles) {
    const entry = index.find(result => result.title === style.name);
    if (entry) for (const term of style.searchTerms) assert.ok(entry.keywords.includes(term), style.slug+': '+term);
  }
});

test('Season 21 search sends card, profile-art and AFK queries to their own reward context', () => {
  const index = buildSearchIndex();
  const cards = index.find(result => result.title === 'Season 21 player cards');
  assert.equal(cards.href, '/guides/player-cards#season-21');
  for (const card of ['Little Helper','Knitted Scarf','Season 21 Dynamic Ranked Card']) assert.ok(cards.keywords.includes(card));
  const winter = index.find(result => result.title === 'Winter Is Coming Bundle');
  assert.equal(winter.href, '/guides/player-cards#wintery-eve');
  assert.ok(winter.summary.includes('profile art'));
  const afk = index.find(result => result.title === 'Moon Cloud Ball');
  assert.ok(afk.summary.includes('AFK Mode at 0.08%'));
  assert.ok(afk.summary.includes('separate from Lucky Spin'));
});


test('Update 100 exposes the official codes, current event and TSH alias without inventing a grade', () => {
  assert.equal(site.latestGameUpdate.updateNumber, 100);
  assert.equal(site.updates[0].slug, 'update-100');
  const batch = newestCodeBatch(site.activeCodes);
  assert.deepEqual(batch.map(row => [row.code, row.reward]).sort(), [
    ['UPDATE_100', '5 Lucky Style Spins'], ['TSH_IS_BACK', '5 Lucky Style Spins'], ['CLANS', '5 Lucky Ability Spins'],
  ].sort());
  assert.deepEqual(codeRewardTotals(batch), { styleSpins: 10, abilitySpins: 5 });
  assert.equal(rates.SECRET_EVENT_UPDATE, 100);
  assert.deepEqual(rates.SECRET_SPIN_RATES, { baseline: { rate: 0.005, pity: 200 }, event: { rate: 0.01, pity: 100 } });
  const style = comparisonStyles.find(row => row.slug === 'timeskip-hinto');
  assert.equal(style.tier, null);
  assert.equal(styleGuideHref(style), '/styles/timeskip-hinto');
  assert.equal(style.scores, null);
  assert.ok(buildSearchIndex().find(row => row.title === 'Timeskip Hinto').keywords.includes('TSH'));
});

test('Update 100 automatic rates change exactly at both boundaries without changing the prior gap', () => {
  for (const [time, boosted] of [
    ['2026-12-10T12:00:00Z', false], ['2026-12-12T16:29:59Z', false],
    ['2026-12-12T16:30:00Z', true], ['2026-12-14T16:29:59Z', true],
    ['2026-12-14T16:30:00Z', false],
  ]) assert.equal(rates.usesSecretEventRates('auto', Date.parse(time)), boosted, time);
  assert.equal(rates.usesSecretEventRates('baseline', Date.parse('2026-12-13T00:00:00Z')), false);
  assert.equal(rates.usesSecretEventRates('event', Date.parse('2026-12-15T00:00:00Z')), true);
  assert.notEqual(rates.getSecretRatePeriod(Date.parse('2026-12-06T00:00:00Z')), rates.getSecretRatePeriod(Date.parse('2026-12-13T00:00:00Z')));
});

test('TSH shares Feiko’s official closing instant while Koruto remains ended and Riku out of rotation', () => {
  const end = Date.parse('2026-12-19T16:30:00Z');
  for (const slug of ['timeskip-hinto', 'feiko']) {
    assert.equal(getStyleRollStatus(slug, end - 1).kind, 'return-window');
    assert.equal(getStyleRollStatus(slug, end).kind, 'window-ended');
  }
  assert.equal(getStyleRollStatus('koruto', Date.parse('2026-12-13T00:00:00Z')).kind, 'window-ended');
  assert.equal(getStyleRollStatus('riku', Date.parse('2026-12-13T00:00:00Z')).kind, 'out-of-rotation');
});
