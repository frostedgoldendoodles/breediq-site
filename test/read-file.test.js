import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileToBlock, unsupportedReason, MAX_UPLOAD_BYTES } from '../lib/onboarding/read-file.js';
import { safeBaseName } from '../api/onboarding/upload.js';

const read = (filename, buffer, maxTextChars = 200000) => fileToBlock({ filename, buffer, maxTextChars });

test('xlsx becomes readable text, every sheet, with real dates', async () => {
    const { block } = await read('kennel.xlsx', readFileSync(new URL('./fixtures/kennel.xlsx', import.meta.url)));
    assert.equal(block.type, 'text');
    assert.match(block.text, /# Sheet: Dams/);
    assert.match(block.text, /Luna,2022-03-14,Red,"Sweet, calm"/);
    assert.match(block.text, /# Sheet: Litters\nDam,Pups\nLuna,7/);
});

test('pdf goes up as a native document block, not text', async () => {
    const { block, chars } = await read('pedigree.pdf', Buffer.from('%PDF-1.7 x'));
    assert.equal(block.type, 'document');
    assert.equal(block.source.media_type, 'application/pdf');
    assert.equal(Buffer.from(block.source.data, 'base64').toString(), '%PDF-1.7 x');
    assert.equal(chars, 0);
});

test('long text is cut and says so', async () => {
    const { block, chars } = await read('notes.txt', Buffer.from('a'.repeat(50)), 10);
    assert.equal(chars, 10);
    assert.match(block.text, /cut short/);
});

test('unreadable types are refused with a next step', async () => {
    for (const f of ['a.docx', 'a.xls', 'a.heic', 'a.exe', 'noext']) assert.ok(unsupportedReason(f), f);
    for (const f of ['a.PDF', 'a.jpg', 'a.xlsx', 'a.csv']) assert.equal(unsupportedReason(f), null, f);
    await assert.rejects(read('a.docx', Buffer.from('x')));
});

test('uploads fit inside Vercel\'s 4.5 MB request limit once base64-encoded', () => {
    assert.ok(MAX_UPLOAD_BYTES * 4 / 3 + 1024 < 4.5 * 1024 * 1024);
});

test('filenames cannot leave the user folder, and keep their extension', () => {
    assert.equal(safeBaseName('../../other/evil.csv'), 'evil.csv');
    assert.equal(safeBaseName('..\\..\\evil.csv'), 'evil.csv');
    const long = safeBaseName('a'.repeat(300) + '.xlsx');
    assert.equal(long.length, 100);
    assert.ok(long.endsWith('.xlsx'));
});
