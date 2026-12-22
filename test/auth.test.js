import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_URL = 'http://db.test';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'k';
process.env.SUPABASE_ANON_KEY = 'k';
delete process.env.STRIPE_SECRET_KEY;

const USER = { id: 'u1', email: 'me@example.com', user_metadata: {} };
globalThis.fetch = async (input) => {
    const { pathname } = new URL(typeof input === 'string' ? input : input.url);
    const body = pathname.endsWith('/token')
        ? { access_token: 'ACCESS-SECRET', refresh_token: 'REFRESH-SECRET', token_type: 'bearer', expires_in: 3600, user: USER }
        : pathname.startsWith('/auth/') ? USER : { plan: 'starter' };
    return new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });
};

for (const name of ['login', 'signup']) {
    test(`${name} keeps session tokens in HttpOnly cookies, out of the response body`, async () => {
        const { default: handler } = await import(`../api/auth/${name}.js`);
        const headers = {};
        const res = { setHeader(k, v) { headers[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
        await handler({ method: 'POST', headers: {}, body: { email: USER.email, password: 'long-enough' } }, res);
        assert.equal(res.code, 200);
        assert.equal(res.body.user.id, USER.id);
        assert.doesNotMatch(JSON.stringify(res.body), /SECRET/);
        assert.equal(headers['Set-Cookie'].length, 2);
        for (const c of headers['Set-Cookie']) assert.match(c, /SECRET;.*HttpOnly;.*Secure/);
    });
}
