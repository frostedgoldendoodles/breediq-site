import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_URL = 'http://db.test';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'k';
process.env.SUPABASE_ANON_KEY = 'k';

// Two breeders. "me" is signed in; "other" must stay invisible.
const ME = 'me', OTHER = 'other';
const ROWS = {
    breeder_relationships: [],
    dogs: [{ id: 'my-dog', user_id: ME, guardian_id: null, photo_url: null }, { id: 'their-dog', user_id: OTHER, guardian_id: 'my-guardian' },
        { id: 'legacy-dog', user_id: ME, guardian_id: 'their-guardian', photo_url: 'odd photo path' }],
    guardians: [{ id: 'my-guardian', user_id: ME }, { id: 'their-guardian', user_id: OTHER }],
    litters: [{ id: 'my-litter', user_id: ME, dam_id: 'my-dog', sire_id: null }, { id: 'their-litter', user_id: OTHER }],
    calendar_events: []
};

// Minimal PostgREST: applies eq/in filters, records writes.
let writes = [];
globalThis.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url);
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
    if (url.pathname.startsWith('/auth/')) return json({ id: ME, email: 'me@example.com' });
    if (url.pathname.startsWith('/storage/')) return json([]);
    const table = url.pathname.split('/').pop();
    const method = init.method || 'GET';
    let rows = ROWS[table] || [];
    for (const [k, v] of url.searchParams) {
        if (v.startsWith('eq.')) rows = rows.filter(r => String(r[k]) === v.slice(3));
        if (v.startsWith('in.(')) { const set = v.slice(4, -1).split(',').map(s => s.replace(/"/g, '')); rows = rows.filter(r => set.includes(String(r[k]))); }
    }
    if (method !== 'GET') { const body = JSON.parse(init.body); writes.push([method, table, body]); rows = [{ id: 'new', ...body }]; }
    const single = String(new Headers(init.headers).get('accept')).includes('vnd.pgrst.object');
    if (single) return rows.length ? json(rows[0]) : json({ code: 'PGRST116', details: '0 rows', message: 'none' }, 406);
    return json(rows);
};

const { default: dogs } = await import('../api/dogs/index.js');
const { default: dog } = await import('../api/dogs/[id].js');
const { default: litters } = await import('../api/litters/index.js');
const { default: litter } = await import('../api/litters/[id].js');
const { default: guardian } = await import('../api/guardians/[id].js');
const { executeTool } = await import('../lib/assistant/tools.js');
const lib = await import('../lib/supabase.js');

async function call(handler, method, body, id) {
    writes = [];
    const res = { headersSent: false, setHeader() {}, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
    await handler({ method, body, query: { id }, headers: { authorization: 'Bearer t' } }, res);
    return res;
}

test('records can only be linked to the caller\'s own dogs and guardians', async () => {
    for (const [h, method, body, id] of [
        [dogs, 'POST', { name: 'A', guardian_id: 'their-guardian' }],
        [dogs, 'POST', { name: 'A', photo_url: 'other/their-dog-1.jpg' }],
        [dog, 'PUT', { guardian_id: 'their-guardian' }, 'my-dog'],
        [dog, 'PUT', { photo_url: 'other/their-dog-1.jpg' }, 'my-dog'],
        [litters, 'POST', { dam_id: 'their-dog' }],
        [litters, 'POST', { dam_id: 'my-dog', sire_id: 'their-dog' }],
        [litter, 'PUT', { sire_id: 'their-dog' }, 'my-litter']
    ]) {
        const res = await call(h, method, body, id);
        assert.equal(res.code, 400, JSON.stringify(body));
        assert.deepEqual(writes, [], JSON.stringify(body));
    }
});

test('own links, cleared links and unchanged links still save', async () => {
    for (const [h, method, body, id, code] of [
        [dogs, 'POST', { name: 'A', guardian_id: 'my-guardian', photo_url: 'https://example.com/a.jpg' }, undefined, 201],
        [dogs, 'POST', { name: 'A', guardian_id: '', photo_url: '' }, undefined, 201],
        [dog, 'PUT', { guardian_id: 'my-guardian' }, 'my-dog', 200],
        [dog, 'PUT', { guardian_id: null, photo_url: null }, 'my-dog', 200],
        [dog, 'PUT', { guardian_id: 'their-guardian', photo_url: 'odd photo path' }, 'legacy-dog', 200],
        [dog, 'PUT', { name: 'B' }, 'legacy-dog', 200],
        [litters, 'POST', { dam_id: 'my-dog', breed_date: '2026-01-01' }, undefined, 201],
        [litter, 'PUT', { dam_id: 'my-dog', status: 'planned' }, 'my-litter', 200]
    ]) assert.equal((await call(h, method, body, id)).code, code, JSON.stringify(body));
});

test('a guardian page lists only the caller\'s dogs', async () => {
    const res = await call(guardian, 'GET', null, 'my-guardian');
    assert.equal(res.code, 200);
    assert.deepEqual(res.body.guardian.dogs, []);
});

test('assistant tools apply the same ownership rule', async () => {
    const supabase = lib.getServiceClient();
    for (const [name, input] of [
        ['create_litter', { dam_id: 'their-dog' }],
        ['create_litter', { dam_id: 'my-dog', sire_id: 'their-dog' }],
        ['link_guardian_to_dog', { dog_id: 'my-dog', guardian_id: 'their-guardian' }],
        ['create_calendar_event', { title: 'x', event_date: '2026-01-01', dog_id: 'their-dog' }],
        ['create_calendar_event', { title: 'x', event_date: '2026-01-01', litter_id: 'their-litter' }]
    ]) {
        writes = [];
        const r = await executeTool(name, { user_id: ME, supabase, input });
        assert.equal(r.ok, false, name);
        assert.match(r.error, /not found in your program/);
        assert.deepEqual(writes, [], name);
    }
    for (const [name, input] of [
        ['create_litter', { dam_id: 'my-dog' }],
        ['link_guardian_to_dog', { dog_id: 'my-dog', guardian_id: 'my-guardian' }],
        ['create_calendar_event', { title: 'x', event_date: '2026-01-01', dog_id: 'my-dog', litter_id: 'my-litter' }]
    ]) assert.equal((await executeTool(name, { user_id: ME, supabase, input })).ok, true, name);
});

test('photo paths cannot leave the program\'s own folder', () => {
    const base = 'https://x.supabase.co/storage/v1/object/sign/dog-photos/';
    for (const ok of [null, '', 'https://example.com/a.jpg', 'me/d-1.jpg', base + 'me/d-1.jpg?token=t']) assert.equal(lib.canUsePhotoUrl(ok, [ME]), true, ok);
    for (const bad of ['other/d-1.jpg', 'me/../other/d-1.jpg', '/other/d.jpg', base + 'other/d-1.jpg', base + 'me%2F..%2Fother%2Fd.jpg', 'me/..', {}]) assert.equal(lib.canUsePhotoUrl(bad, [ME]), false, String(bad));
});
