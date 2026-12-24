import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('public pages ship real text, not an empty shell', () => {
    for (const p of ['index', 'contact', 'privacy', 'terms']) {
        const root = /<div id="root">([\s\S]*)<\/div><!--\/root-->/.exec(read(`${p}.html`));
        assert.ok(root && root[1].length > 1000, p);
    }
});

test('no raw HTML entities shown as text', () => {
    for (const p of ['index', 'contact', 'privacy', 'terms']) assert.doesNotMatch(read(`${p}.html`), /&amp;[a-z]+;/, p);
});

test('unbuilt features are labelled, and no trial or invented claims are advertised', () => {
    const html = read('index.html');
    for (const f of ['AI pairing advisor', 'Buyer communications', 'Financial tracking']) assert.ok(html.includes(`${f} (planned)`), f);
    assert.doesNotMatch(html, /14-Day Free Trial|Embark integration|any format|Runs its whole program/i);
    assert.match(html, /Founder of BreedIQ/);
});

test('sitemap lists every guide and only pages that exist', () => {
    const map = read('sitemap.xml');
    for (const f of readdirSync(new URL('../content/learn', import.meta.url)).filter((f) => f.endsWith('.md'))) {
        assert.ok(map.includes(`https://breediq.ai/learn/${f.replace('.md', '')}<`), f);
    }
    for (const [, p] of map.matchAll(/<loc>https:\/\/breediq\.ai\/([^<]*)<\/loc>/g)) {
        const file = p === '' ? 'index.html' : p === 'learn' ? 'learn/index.html' : `${p}.html`;
        assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), p);
    }
});

test('due date calculator counts across month and leap-year ends', () => {
    const module = { exports: null };
    vm.runInNewContext(read('content/learn/dog-due-date-calculator.widget.js'), { module, Date });
    const iso = (d, k) => Array.from(module.exports(d, k), (x) => x.toISOString().slice(0, 10));
    assert.deepEqual(iso('2026-12-22', 'breeding'), ['2027-02-18', '2027-02-23', '2027-03-04']);
    assert.deepEqual(iso('2027-12-31', 'ovulation'), ['2028-03-01', '2028-03-03', '2028-03-05']);
});

test('next heat calculator uses her own gaps, and the published range when there are none', () => {
    const module = { exports: null };
    vm.runInNewContext(read('content/learn/next-heat-calculator.widget.js'), { module, Date });
    const iso = (t) => new Date(t).toISOString().slice(0, 10);
    const run = (...dates) => module.exports(dates.map((date) => ({ date, litter: false })));

    // The worked example printed in the guide, entered out of order with a repeat.
    const own = run('2026-10-05', '2025-02-01', '2026-03-20', '2025-08-10', '2025-08-10');
    assert.deepEqual(Array.from(own.gaps, (g) => g.days), [190, 222, 199]);
    assert.deepEqual([iso(own.start), iso(own.end), own.average], ['2027-04-13', '2027-05-15', 204]);
    assert.ok(!own.checkShort && !own.checkLong);

    const one = run('2026-08-31');
    assert.deepEqual([iso(one.start), iso(one.common[0]), iso(one.common[1]), iso(one.end)],
        ['2027-01-31', '2027-02-28', '2027-03-31', '2027-08-31']);

    const two = run('2026-01-01', '2026-07-20');
    assert.equal(iso(two.start), '2027-02-05');
    assert.equal(two.start, two.end);

    assert.ok(run('2025-01-01', '2025-07-01', '2026-07-01').checkLong);
    assert.ok(run('2026-01-01', '2026-01-20').checkShort);
    const litter = module.exports([{ date: '2026-01-01', litter: true }, { date: '2026-08-01', litter: false }]);
    assert.ok(litter.gaps[0].litter && !litter.afterLitter);
});

test('vercel.json lists specific functions before the catch-all', () => {
    const keys = Object.keys(JSON.parse(read('vercel.json')).functions);
    assert.equal(keys.indexOf('api/**/*.js'), keys.length - 1);
});

test('agent playbooks are committed, not ignored', async () => {
    const { execFileSync } = await import('node:child_process');
    const files = execFileSync('git', ['ls-files', '.claude/skills'], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
    assert.match(files, /breediq-site-care\/SKILL\.md/);
    assert.match(files, /breediq-marketing\/SKILL\.md/);
});

test('guardian record sheet stays one plain block of text', () => {
    const sheet = /<pre id="sheet"[^>]*>([\s\S]*?)<\/pre>/.exec(read('learn/guardian-home-records.html'))[1];
    assert.doesNotMatch(sheet, /</);
    assert.match(sheet, /CHECK-INS/);
});
