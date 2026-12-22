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
