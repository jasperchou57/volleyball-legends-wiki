import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSiteModule } from '../lib/load-site-module.mjs';

const site = loadSiteModule('src/data/volleyball.ts');
const rates = loadSiteModule('src/lib/volleyball/secret-event.ts');
const { getStyleRollStatus, rerollStyles, rollTargetRarity } = loadSiteModule('src/lib/volleyball/style-roll-status.ts');
const { readSpinBudgetParams, spinBudgetHref, readRerollAdvisorParams, rerollAdvisorHref } = loadSiteModule('src/lib/volleyball/spin-budget-params.ts');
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


test('Update 100 retains its codes, event history and unrated TSH alias', () => {
  assert.ok(site.updates.some(row => row.slug === 'update-100'));
  const batch = site.activeCodes.filter(row => ['UPDATE_100', 'TSH_IS_BACK', 'CLANS'].includes(row.code));
  assert.deepEqual(batch.map(row => [row.code, row.reward]).sort(), [
    ['UPDATE_100', '5 Lucky Style Spins'], ['TSH_IS_BACK', '5 Lucky Style Spins'], ['CLANS', '5 Lucky Ability Spins'],
  ].sort());
  assert.deepEqual(codeRewardTotals(batch), { styleSpins: 10, abilitySpins: 5 });
  assert.ok(rates.SECRET_EVENT_WINDOWS.some(event => event.id === 'update-100-weekend'));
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

test('a later TSH return keeps the original Update 100 closing instant in history without extending Feiko', () => {
  const history = site.getAvailabilityHistory('Style', 'timeskip-hinto');
  assert.equal(history.find(event => event.updateNumber === 100).endsAt, '2026-12-19T11:30:00-05:00');
  assert.equal(site.getLatestAvailability('Style', 'timeskip-hinto').updateNumber, 101);
  const searchEntry = buildSearchIndex().find(row => row.title === 'Timeskip Hinto');
  assert.ok(searchEntry.summary.includes('December 19–23, 2026'));
  assert.ok(searchEntry.keywords.includes('update 101'));
  assert.equal(getStyleRollStatus('feiko', Date.parse('2026-12-19T16:30:00Z')).kind, 'window-ended');
  assert.equal(getStyleRollStatus('koruto', Date.parse('2026-12-13T00:00:00Z')).kind, 'window-ended');
  assert.equal(getStyleRollStatus('riku', Date.parse('2026-12-13T00:00:00Z')).kind, 'out-of-rotation');
});

// Update 101: exercise the shared data paths that control player decisions.
test('Update 101 adds exactly the announced new rewards and retains earlier codes', () => {
  assert.equal(site.latestGameUpdate.updateNumber, 101);
  assert.equal(site.updates[0].slug, 'update-101');
  const eventResult = buildSearchIndex().find(row => row.href === `/updates/update-${site.latestGameUpdate.updateNumber}#lucky-event`);
  assert.ok(eventResult.summary.includes('January 1, 2027'));
  assert.ok(eventResult.keywords.includes('update 101'));
  const batch = newestCodeBatch(site.activeCodes);
  assert.deepEqual(batch.map(row => [row.code, row.reward]).sort(), [
    ['UPDATE_101', '5 Lucky Style Spins'], ['MERRY_CHRISTMAS', '5 Lucky Style Spins'], ['LEAD_FEET_IS_BACK', '5 Lucky Ability Spins'],
  ].sort());
  assert.deepEqual(codeRewardTotals(batch), { styleSpins: 10, abilitySpins: 5 });
  for (const row of batch) assert.ok(row.sources.some(source => source.url.endsWith('/1583884229991735349')));
  for (const code of ['UPDATE_100', 'TSH_IS_BACK', 'CLANS']) assert.ok(site.activeCodes.some(row => row.code === code));
});

test('Christmas rates run continuously across the year boundary while the preceding gap stays normal', () => {
  assert.equal(rates.SECRET_EVENT_UPDATE, 101);
  for (const [time, boosted] of [
    ['2026-12-14T16:30:00Z', false], ['2026-12-18T18:00:00Z', false],
    ['2026-12-19T16:29:59Z', false], ['2026-12-19T16:30:00Z', true],
    ['2026-12-23T16:30:00Z', true], ['2026-12-26T16:30:00Z', true],
    ['2027-01-01T04:59:59Z', true], ['2027-01-01T05:00:00Z', false],
  ]) assert.equal(rates.usesSecretEventRates('auto', Date.parse(time)), boosted, time);
  assert.equal(rates.getSecretRatePeriod(Date.parse('2026-12-13T00:00:00Z')), 'update-100-weekend');
  assert.equal(rates.getSecretRatePeriod(Date.parse('2026-12-20T00:00:00Z')), 'update-101-christmas');
  assert.notEqual(rates.getSecretRatePeriod(Date.parse('2026-12-18T00:00:00Z')), rates.getSecretRatePeriod(Date.parse('2026-12-20T00:00:00Z')));
});

test('TSH and TSK use the new return deadline without changing old style availability', () => {
  const end = Date.parse('2026-12-23T16:30:00Z');
  for (const slug of ['timeskip-hinto', 'timeskip-kyamo']) {
    assert.equal(getStyleRollStatus(slug, end - 1).kind, 'return-window');
    assert.equal(getStyleRollStatus(slug, end).kind, 'window-ended');
  }
  assert.equal(getStyleRollStatus('feiko', end - 1).kind, 'window-ended');
  assert.equal(getStyleRollStatus('riku', end - 1).kind, 'out-of-rotation');
  assert.equal(site.getLatestAvailability('Ability', 'lead-feet').updateNumber, 101);
  assert.equal(site.getLatestAvailability('Ability', 'lead-feet').endsAt, undefined);
});

test('TSK survives both directions of the budget handoff, saved plans and comparison', () => {
  const slug = 'timeskip-kyamo';
  const query = href => Object.fromEntries(new URL(href, 'https://example.com').searchParams);
  const initial = readRerollAdvisorParams({ target: slug, spins: '37', mode: 'auto' });
  const budget = readSpinBudgetParams(query(spinBudgetHref(initial.spins, initial.mode, initial.style.slug)));
  assert.equal(budget.style.slug, slug);
  const returned = readRerollAdvisorParams(query(rerollAdvisorHref(budget.spins, budget.mode, budget.style.slug, {rarity:'Secret', keep:true})));
  assert.equal(returned.style.slug, slug);
  assert.equal(returned.spins, 37);
  assert.equal(returned.keep, true);
  const saved = { id:'1797768000000',keep:true,slots:'yes',available:'yes',spins:37,target:'Secret',event:true,styleSlug:slug,ratePeriod:'update-101-christmas' };
  assert.deepEqual(readSavedRerollPlans([saved]), [saved]);
  assert.equal(resumeRerollPlan(saved).styleSlug, slug);
  assert.equal(resumeRerollPlan(saved).available, 'unsure');
  const pair = comparisonPair(slug);
  assert.equal(pair.a, slug);
  assert.notEqual(pair.a, pair.b);
});

test('Kazana hands off to Akari and Jinko for 24 hours', () => {
  const { christmasReturnPhase, christmasReturns } = loadSiteModule('src/data/update-101.ts');
  const start = Date.parse('2026-12-23T16:30:00Z');
  const change = Date.parse('2026-12-25T16:30:00Z');
  const end = Date.parse('2026-12-26T16:30:00Z');
  assert.equal(christmasReturnPhase(null), 'schedule');
  assert.equal(christmasReturnPhase(start - 1), 'schedule');
  assert.equal(christmasReturnPhase(start), 'kazana');
  assert.equal(christmasReturnPhase(change - 1), 'kazana');
  assert.equal(getStyleRollStatus('kazana', change - 1).kind, 'return-window');
  assert.equal(getStyleRollStatus('kazana', change).kind, 'window-ended');
  assert.equal(christmasReturnPhase(change), 'christmas-day');
  assert.equal(christmasReturnPhase(end - 1), 'christmas-day');
  assert.equal(christmasReturnPhase(end), 'ended');
  for (const slug of ['akari', 'jinko']) {
    assert.equal(getStyleRollStatus(slug, change).kind, 'return-window');
    assert.equal(getStyleRollStatus(slug, end - 1).kind, 'return-window');
    assert.equal(getStyleRollStatus(slug, end).kind, 'window-ended');
    assert.equal(site.getLatestAvailability('Style', slug).updateNumber, 101);
    const plan = readRerollAdvisorParams({target: slug, spins: '37'});
    assert.equal(plan.style.slug, slug);
    const saved = {id:'1798200000000',keep:true,slots:'yes',available:'yes',spins:37,target:rollTargetRarity(slug),event:true,styleSlug:slug};
    const resumed = resumeRerollPlan(readSavedRerollPlans([saved])[0]);
    assert.equal(resumed.styleSlug, slug);
    assert.equal(resumed.rarity, slug === 'akari' ? 'Ultra' : 'Secret');
  }
  assert.deepEqual(comparisonPair('akari', 'jinko'), {a:'akari', b:'jinko'});
  assert.equal(readSpinBudgetParams({target:'jinko'}).style.name, 'Jinko');
  assert.equal(Date.parse(christmasReturns.christmasDayEndsAt) - Date.parse(christmasReturns.kazanaEndsAt), 86400000);
  assert.equal(rates.getSecretRatePeriod(end), 'update-101-christmas');
  assert.equal(readRerollAdvisorParams({target:'mystery'}).style, undefined);
});

test('Kazana stays selected across the advisor, Secret Style budget, saved plans and comparison', () => {
  const query = href => Object.fromEntries(new URL(href, 'https://example.com').searchParams);
  const initial = readRerollAdvisorParams({target:'kazana',spins:'37',mode:'auto'});
  const budget = readSpinBudgetParams(query(spinBudgetHref(initial.spins, initial.mode, initial.style.slug)));
  assert.equal(budget.pool, 'style');
  assert.equal(budget.style.name, 'Kazana');
  const returned = readRerollAdvisorParams(query(rerollAdvisorHref(budget.spins, budget.mode, budget.style.slug)));
  assert.equal(returned.style.slug, 'kazana');
  assert.equal(returned.spins, 37);
  assert.equal(comparisonPair(returned.style.slug).a, 'kazana');
  const saved = {id:'1798142400000',keep:true,slots:'yes',available:'yes',spins:37,target:'Secret',event:true,styleSlug:'kazana',ratePeriod:'update-101-christmas'};
  const resumed = resumeRerollPlan(readSavedRerollPlans([saved])[0]);
  assert.equal(resumed.styleSlug, 'kazana');
  assert.equal(resumed.available, 'unsure');
});

test('Christmas search separates the first gift, match rewards, returns and bundles', () => {
  const { update101SectionIds, update101Sections } = loadSiteModule('src/data/update-101.ts');
  assert.equal(update101Sections.length, update101SectionIds.length);
  assert.match(update101Sections[update101SectionIds.indexOf('lucky-event')].title, /2× Lucky/);
  const index = buildSearchIndex();
  assert.ok(index.some(row => row.title.includes('Kazana') && row.href === '/style-return-dates#christmas-returns'));
  const gifts = index.find(row => row.keywords.includes('xmas presents'));
  assert.equal(gifts.href, '/guides/beginner#christmas-presents');
  assert.match(gifts.summary, /December 25.*5 Lucky Style Spins.*60 minutes.*15 more.*AFK/);
  const match = index.find(row => row.href === '/updates/update-101#match-gifts');
  assert.match(match.summary, /Ranked or Ice Fishing.*small chance.*everyone/);
  const rewards = update101Sections[update101SectionIds.indexOf('match-gifts')].items.join(' ');
  assert.match(rewards, /100 Lucky Style Spins and a keepsake.*up to 5 Lucky Style Spins.*January 1, 2027/);
  assert.ok(index.some(row => /Akari and Jinko/.test(row.title) && row.href === '/updates/update-101#christmas-returns'));
  assert.doesNotMatch(gifts.summary, /11:30|bundle|code|quest|daily|December 31/i);
});

test('Christmas posters pair the correct Style, time and official announcement', () => {
  const { christmasReturnPosters: posters, christmasReturns: returns } = loadSiteModule('src/data/update-101.ts');
  assert.deepEqual(posters.map(p => p.source), [returns.kazanaSource, returns.christmasDaySource]);
  assert.match(posters[0].dates, /Dec 23–25.*11:30 AM ET/);
  assert.match(posters[1].dates, /Dec 25–26.*11:30 AM ET/);
  assert.match(posters[0].alt, /Kazana/);
  assert.equal(posters[1].name, "Akari & Jinko");
  assert.match(posters[1].alt, /question marks/);
  assert.equal(new Set(posters.map(p => p.src)).size, 2);
  for (const {src} of posters) assert.match(src, /^\/images\/updates\/update-101\/[a-z-]+-[a-f0-9]{12}\.webp$/);
});

test('Christmas flash codes expire independently and stay out of Update 101 launch totals', () => {
  const { christmasCodes, christmasCodeStatus } = loadSiteModule('src/data/codes-automation.ts');
  assert.deepEqual(christmasCodes.map(row => [row.code, row.reward, Date.parse(row.endsAt)]), [
    ['GOOD_LUCK_SPINNING', '5 Lucky Style Spins', 1798246886000],
    ['SPINS_TEST_CODE', '5 Style Spins', 1798261200000],
  ]);
  for (const {code, endsAt} of christmasCodes) {
    assert.equal(christmasCodeStatus(endsAt, null), 'scheduled');
    assert.equal(christmasCodeStatus(endsAt, Date.parse(endsAt) - 1), 'available');
    assert.equal(christmasCodeStatus(endsAt, Date.parse(endsAt)), 'expired');
    assert.ok(!site.activeCodes.some(row => row.code === code));
    const result = buildSearchIndex().find(row => row.title === code);
    assert.equal(result.href, '/codes#christmas-codes');
    assert.deepEqual(result.expiry, { at: endsAt, href: '/codes/expired#christmas-codes' });
  }
});
