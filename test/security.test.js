import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOL_SCHEMAS, DESTRUCTIVE_TOOLS, executeTool, isDestructiveCallConfirmed } from '../lib/assistant/tools.js';
import { hit, clientKey } from '../lib/rate-limit.js';

// Chainable stand-in for the supabase query builder.
function db(tables = {}, log = []) {
    return { log, from(table) {
        const rows = tables[table] || [];
        const q = new Proxy({}, { get(_, k) {
            if (k === 'then') return (ok) => ok({ data: rows, error: null });
            if (k === 'single' || k === 'maybeSingle') return async () => ({ data: rows[0] || null, error: null });
            return (...args) => { if (['delete', 'insert', 'update'].includes(k)) log.push([k, table, args[0]]); return q; };
        } });
        return q;
    } };
}
const DOG = { id: 'dog-1', user_id: 'u1', name: 'Gigi', status: 'active' };

test('the model cannot confirm its own deletions', async () => {
    for (const t of TOOL_SCHEMAS) assert.ok(!('confirm_delete' in (t.input_schema.properties || {})), t.name);
    const supabase = db({ dogs: [DOG] });
    const r = await executeTool('delete_dog', { user_id: 'u1', supabase, input: { id: DOG.id, confirm_delete: true }, confirm_delete: false });
    assert.equal(r.requires_confirmation, true);
    assert.deepEqual(supabase.log, []);
});

test('a confirmed deletion runs', async () => {
    const supabase = db({ dogs: [DOG] });
    await executeTool('delete_dog', { user_id: 'u1', supabase, input: { id: DOG.id }, confirm_delete: true });
    assert.equal(supabase.log[0][0], 'delete');
});

test('approval must match the exact tool and record', () => {
    const ok = { tool_name: 'delete_dog', target_id: 'dog-1' };
    assert.equal(isDestructiveCallConfirmed(ok, 'delete_dog', { id: 'dog-1' }), true);
    for (const [c, t, i] of [
        [ok, 'delete_dog', { id: 'other' }], [ok, 'delete_litter', { id: 'dog-1' }], [ok, 'delete_dog', { name_match: 'Gigi' }],
        [null, 'delete_dog', { id: 'dog-1' }], ['yes', 'delete_dog', { id: 'dog-1' }], [{ tool_name: 'delete_dog' }, 'delete_dog', {}]
    ]) assert.equal(isDestructiveCallConfirmed(c, t, i), false);
});

test('every advertised tool has an executor, and every delete tool is gated', async () => {
    for (const t of TOOL_SCHEMAS) {
        const r = await executeTool(t.name, { user_id: 'u', supabase: db(), input: {}, confirm_delete: false });
        assert.doesNotMatch(r.error || '', /Unknown tool/, t.name);
        if (t.name.startsWith('delete_')) assert.ok(DESTRUCTIVE_TOOLS.has(t.name), t.name);
    }
});

test('rate limiter limits per key and prefers the user id', () => {
    const L = { windowMs: 60000, max: 2 };
    assert.equal(hit('t1', L).limited, false);
    assert.equal(hit('t1', L).limited, false);
    assert.equal(hit('t1', L).limited, true);
    assert.equal(hit('t2', L).limited, false);
    assert.equal(clientKey({ headers: { 'x-forwarded-for': '1.1.1.1' } }, 'u9'), 'u:u9');
});

test('authenticated responses are never cacheable, including 401s', async () => {
    process.env.SUPABASE_URL ||= 'http://127.0.0.1:9';
    process.env.SUPABASE_SERVICE_ROLE_KEY ||= 'k';
    process.env.SUPABASE_ANON_KEY ||= 'k';
    const { requireAuth } = await import('../lib/supabase.js');
    const headers = {};
    const res = { headersSent: false, setHeader: (k, v) => { headers[k] = v; }, status(c) { this.code = c; return this; }, json() { return this; } };
    assert.equal(await requireAuth({ headers: {} }, res), null);
    assert.equal(res.code, 401);
    assert.match(headers['Cache-Control'], /no-store/);
});
