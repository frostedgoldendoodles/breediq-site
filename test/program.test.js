import test from 'node:test';
import assert from 'node:assert/strict';
import { executeTool } from '../lib/assistant/tools.js';
import { buildEvents, renderIcs } from '../api/calendar/feed/[token].js';

const DAY = 86400000;
const iso = (d) => new Date(Date.now() + d * DAY).toISOString().slice(0, 10);
const db = (tables) => ({ from(t) {
    const q = new Proxy({}, { get: (_, k) => k === 'then' ? (ok) => ok({ data: tables[t] || [], error: null }) : () => q });
    return q;
} });
const dogs = [
    { id: 'd1', name: 'Gigi', status: 'active', role: 'dam', heat_status: 'pregnant', last_heat_date: iso(-30), avg_heat_cycle_days: 180, vet_last_visit: iso(-100) },
    { id: 'd2', name: 'Stormi', status: 'active', role: 'dam', heat_status: 'none', last_heat_date: iso(-175), avg_heat_cycle_days: 180, vet_last_visit: iso(-400) }
];

test('program overview: pregnancy day, upcoming heat, overdue vet', async () => {
    const litters = [{ id: 'l1', status: 'confirmed', breed_date: iso(-30), dam: { id: 'd1', name: 'Gigi' } }];
    const { ok, result } = await executeTool('get_program_overview', { user_id: 'u', supabase: db({ dogs, litters }), input: {} });
    assert.equal(ok, true);
    assert.equal(result.active_pregnancies[0].gestation_day, 30);
    assert.deepEqual(result.heats_due_within_horizon.map(h => h.dog), ['Stormi']);
    assert.deepEqual(result.vet_visits_overdue.map(v => v.dog), ['Stormi']);
});

test('calendar feed includes custom events and is valid ICS', async () => {
    const events = await buildEvents(db({ dogs, litters: [], calendar_events: [
        { id: 'c1', title: 'Vet; bring records, x2', event_date: iso(5), event_type: 'vet', dog_id: 'd1' }
    ] }), 'u');
    const ics = renderIcs(events, { calendarName: 'T' });
    assert.ok(ics.includes('UID:custom-c1@breediq.ai'));
    assert.ok(ics.includes('Vet\\; bring records\\, x2'));
    assert.equal(ics.match(/BEGIN:VEVENT/g).length, events.length);
});
