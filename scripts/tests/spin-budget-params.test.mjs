import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSiteModule } from '../lib/load-site-module.mjs';

const { readSpinBudgetParams, readRerollAdvisorParams, readToolPlanQuery, spinBudgetPlanHref, spinBudgetHref, abilitySpinBudgetHref, rerollAdvisorHref, MAX_SPIN_BUDGET } = loadSiteModule('src/lib/volleyball/spin-budget-params.ts');
const { usesSecretEventRates } = loadSiteModule('src/lib/volleyball/secret-event.ts');
const readLink = href => readSpinBudgetParams(Object.fromEntries(new URL(href, 'https://example.com').searchParams));

test('Ability entry links retain their pool and target through budgets and sharing', () => {
  for (const [slug, name] of [['lead-feet', 'Lead Feet'], ['magnetic-pull', 'Magnetic Pull']]) {
    const entered = readLink(abilitySpinBudgetHref(slug));
    assert.deepEqual(entered, { spins: 50, mode: 'auto', pool: 'ability', ability: { slug, name } });
    for (const mode of ['auto', 'baseline', 'event']) {
      const plan = { ...entered, spins: 37, mode };
      const href = spinBudgetPlanHref({ ...plan, pity: 30, available: 'yes', slots: 'yes' });
      assert.deepEqual(readLink(href), plan);
      assert.deepEqual([...new URL(href, 'https://example.com').searchParams.keys()].sort(), ['mode', 'pool', 'spins', 'target']);
    }
  }
});

test('Ability budgets reject conflicting Style targets, repeated targets and unsupported Evo inputs', () => {
  const generic = { spins: 50, mode: 'auto', pool: 'ability' };
  for (const target of ['timeskip-hinto', 'unknown', ['lead-feet', 'magnetic-pull']]) {
    assert.deepEqual(readSpinBudgetParams({ pool: 'ability', target }), generic);
  }
  assert.deepEqual(readSpinBudgetParams({ pool: 'ability', target: 'lead-feet', rarity: 'evo' }), {
    ...generic, ability: { slug: 'lead-feet', name: 'Lead Feet' },
  });
  assert.deepEqual(readLink(spinBudgetPlanHref({ ...generic, rarity: 'Evo', style: { slug: 'timeskip-hinto', name: 'Timeskip Hinto' } })), generic);
  assert.deepEqual(readSpinBudgetParams(readToolPlanQuery(new URLSearchParams('pool=ability&pool=style&target=lead-feet'))), { spins: 50, mode: 'auto' });
  assert.equal(readRerollAdvisorParams({ pool: 'ability', target: 'lead-feet' }).style, undefined);
});

test('shareable budgets preserve the selected rarity and pool without adding game confirmations', () => {
  for (const plan of [
    { spins: 0, mode: 'auto' },
    { spins: MAX_SPIN_BUDGET, mode: 'event', pool: 'style' },
    { spins: 63, mode: 'baseline', pool: 'style', style: { slug: 'feiko', name: 'Feiko' } },
    { spins: 41, mode: 'event', rarity: 'Evo' },
  ]) {
    const href = spinBudgetPlanHref({ ...plan, pity: 30, available: 'yes', slots: 'yes' });
    assert.deepEqual(readLink(href), plan);
    const query = new URL(href, 'https://example.com').searchParams;
    for (const key of ['pity', 'available', 'slots', 'keep']) assert.equal(query.has(key), false);
  }
  const evo = spinBudgetPlanHref({ spins: 41, mode: 'auto', rarity: 'Evo', pool: 'style', style: { slug: 'feiko', name: 'Feiko' } });
  assert.deepEqual(readLink(evo), { spins: 41, mode: 'auto', rarity: 'Evo' });
  assert.equal(new URL(evo, 'https://example.com').searchParams.has('target'), false);
});

test('advisor share links retain keep/replace preferences and rarity choices without sharing safety checks', () => {
  for (const rarity of ['Secret', 'Limited Secret', 'Ultra']) {
    for (const keep of [true, false]) {
      const href = rerollAdvisorHref(63, 'event', undefined, { rarity, keep });
      const query = readToolPlanQuery(new URL(href, 'https://example.com').searchParams);
      assert.deepEqual(readRerollAdvisorParams(query), { spins: 63, mode: 'event', pool: 'style', rarity, keep });
      assert.deepEqual(Object.keys(query).filter(key => query[key] !== undefined).sort(), ['keep', 'mode', 'pool', 'rarity', 'spins']);
    }
  }
  const href = rerollAdvisorHref(0, 'auto', 'feiko', { rarity: 'Ultra', keep: false });
  assert.deepEqual(readRerollAdvisorParams(readToolPlanQuery(new URL(href, 'https://example.com').searchParams)), {
    spins: 0, mode: 'auto', pool: 'style', style: { slug: 'feiko', name: 'Feiko' }, keep: false,
  });
});

test('repeated share parameters cannot silently select a different plan', () => {
  const query = readToolPlanQuery(new URLSearchParams('spins=63&spins=0&mode=event&mode=baseline&target=feiko&target=riku&rarity=Ultra&rarity=Secret&keep=no&keep=yes&pity=30&slots=yes'));
  assert.deepEqual(readSpinBudgetParams(query), { spins: 50, mode: 'auto' });
  assert.deepEqual(readRerollAdvisorParams(query), { spins: 80, mode: 'auto' });
  assert.equal('pity' in query, false);
  assert.equal('slots' in query, false);
  for (const rarity of ['unknown', ['evo', 'Secret']]) assert.deepEqual(readSpinBudgetParams({ rarity }), { spins: 50, mode: 'auto' });
});

test('budget-to-advisor handoff preserves supported choices without transferring safety confirmations or pity', () => {
  for (const mode of ['auto', 'baseline', 'event']) {
    for (const spins of [0, 37, 1001, MAX_SPIN_BUDGET]) {
      const url = new URL(rerollAdvisorHref(spins, mode, 'feiko'), 'https://example.com');
      assert.equal(url.pathname, '/tools/reroll-advisor');
      assert.deepEqual(readRerollAdvisorParams(Object.fromEntries(url.searchParams)), {
        spins, mode, pool: 'style', style: { slug: 'feiko', name: 'Feiko' },
      });
      assert.deepEqual([...url.searchParams.keys()].sort(), ['mode', 'pool', 'spins', 'target']);
    }
  }
  assert.deepEqual(readRerollAdvisorParams(Object.fromEntries(new URL(rerollAdvisorHref(0, 'auto'), 'https://example.com').searchParams)), {
    spins: 0, mode: 'auto', pool: 'style',
  });
});

test('advisor query validation retains its own defaults and rejects ambiguous or invalid inputs', () => {
  assert.deepEqual(readRerollAdvisorParams({}), { spins: 80, mode: 'auto' });
  assert.equal(readRerollAdvisorParams({ target: 'feiko' }).spins, 80);
  for (const spins of ['', '-1', '1.5', 'Infinity', '1e3', '100001', ['37', '80']]) {
    assert.equal(readRerollAdvisorParams({ spins }).spins, 80);
  }
  for (const mode of ['unknown', ['event', 'baseline']]) assert.equal(readRerollAdvisorParams({ mode }).mode, 'auto');
  for (const target of ['unknown', ['feiko', 'riku']]) {
    assert.deepEqual(readRerollAdvisorParams({ target, pity: '30', available: 'yes', slots: 'yes' }), { spins: 80, mode: 'auto' });
  }
});

test('automatic round trips recalculate rates after the announced Update 99 event ends', () => {
  const url = new URL(rerollAdvisorHref(37, 'auto', 'feiko'), 'https://example.com');
  const plan = readRerollAdvisorParams(Object.fromEntries(url.searchParams));
  const returned = readLink(spinBudgetHref(plan.spins, plan.mode, plan.style?.slug));
  assert.deepEqual(returned, { spins: 37, mode: 'auto', pool: 'style', style: { slug: 'feiko', name: 'Feiko' } });
  assert.equal(usesSecretEventRates(returned.mode, Date.parse('2026-12-06T00:00:00Z')), true);
  assert.equal(usesSecretEventRates(returned.mode, Date.parse('2026-12-10T00:00:00Z')), false);
});

test('reroll links preserve the budget, mode and selected style without transferring pity or pool confirmation', () => {
  for (const mode of ['auto', 'baseline', 'event']) {
    for (const spins of [0, 37, 1001, MAX_SPIN_BUDGET]) {
      const href = spinBudgetHref(spins, mode, 'yogan');
      assert.deepEqual(readLink(href), { spins, mode, pool: 'style', style: { slug: 'yogan', name: 'Yogan' } });
      assert.deepEqual([...new URL(href, 'https://example.com').searchParams.keys()].sort(), ['mode', 'pool', 'spins', 'target']);
    }
  }
  assert.deepEqual(readLink(spinBudgetHref(80, 'baseline')), { spins: 80, mode: 'baseline', pool: 'style' });
});

test('automatic links keep following the schedule across the weekend, gap and Thanksgiving', () => {
  const plan = readLink(spinBudgetHref(37, 'auto', 'yogan'));
  for (const [time, boosted] of [
    ['2026-11-22T12:00:00Z', true],
    ['2026-11-25T12:00:00Z', false],
    ['2026-11-26T12:00:00Z', true],
    ['2026-11-28T12:00:00Z', false],
  ]) assert.equal(usesSecretEventRates(plan.mode, Date.parse(time)), boosted);
});

test('invalid, repeated and unsupported query values fall back safely', () => {
  assert.deepEqual(readSpinBudgetParams({}), { spins: 50, mode: 'auto' });
  for (const spins of ['', '-1', '1.5', 'NaN', 'Infinity', '1e3', '100001', ['37', '80']]) {
    assert.equal(readSpinBudgetParams({ spins }).spins, 50);
  }
  for (const mode of ['unknown', ['event', 'baseline']]) assert.equal(readSpinBudgetParams({ mode }).mode, 'auto');
  for (const target of ['unknown', ['yogan', 'riku']]) {
    assert.deepEqual(readSpinBudgetParams({ target, pity: '30', available: 'yes' }), { spins: 50, mode: 'auto' });
  }
});


test('TSH survives advisor, budget, share and saved-plan round trips while safety confirmations reset', () => {
  const { readSavedRerollPlans, resumeRerollPlan } = loadSiteModule('src/lib/volleyball/reroll-plans.ts');
  for (const mode of ['auto','baseline','event']) {
    const shared = rerollAdvisorHref(37, mode, 'timeskip-hinto', {keep:true});
    const advisor = readRerollAdvisorParams(readToolPlanQuery(new URL(shared, 'https://example.com').searchParams));
    assert.equal(advisor.style.slug, 'timeskip-hinto');
    assert.equal(advisor.keep, true);
    const budget = readLink(spinBudgetHref(advisor.spins, advisor.mode, advisor.style.slug));
    assert.deepEqual(budget, {spins:37,mode,pool:'style',style:{slug:'timeskip-hinto',name:'Timeskip Hinto'}});
    assert.deepEqual(readLink(spinBudgetPlanHref(budget)), budget);
    const returned = readRerollAdvisorParams(readToolPlanQuery(new URL(rerollAdvisorHref(budget.spins,budget.mode,budget.style.slug), 'https://example.com').searchParams));
    assert.equal(returned.style.slug, 'timeskip-hinto');
  }
  const saved = {id:'1797148800000',keep:true,slots:'yes',available:'yes',spins:37,target:'Secret',event:true,styleSlug:'timeskip-hinto',ratePeriod:'update-100-weekend'};
  assert.deepEqual(readSavedRerollPlans([saved]), [saved]);
  assert.deepEqual(resumeRerollPlan(saved), {keep:true,spins:37,rarity:'Secret',styleSlug:'timeskip-hinto',slots:'unsure',available:'unsure',mode:'auto'});
});
