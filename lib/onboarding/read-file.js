// Turns an uploaded onboarding file into Claude content blocks.
//
// PDFs and .xlsx used to be decoded with .text(), which hands the model raw
// zip/PDF bytes. PDFs now go up as native document blocks and spreadsheets
// are converted to CSV text first.
import readXlsxFile from 'read-excel-file/node';

export const FILE_TYPES = {
    jpg:  { kind: 'image', mime: 'image/jpeg' },
    jpeg: { kind: 'image', mime: 'image/jpeg' },
    png:  { kind: 'image', mime: 'image/png' },
    gif:  { kind: 'image', mime: 'image/gif' },
    webp: { kind: 'image', mime: 'image/webp' },
    pdf:  { kind: 'pdf', mime: 'application/pdf' },
    xlsx: { kind: 'spreadsheet', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
    csv:  { kind: 'spreadsheet', mime: 'text/csv' },
    txt:  { kind: 'text', mime: 'text/plain' },
    md:   { kind: 'text', mime: 'text/markdown' }
};

// Vercel rejects function request bodies over 4.5 MB before our code runs.
// Files travel as base64 (4/3 larger) inside JSON, so this is the real cap.
export const MAX_UPLOAD_BYTES = 3.2 * 1024 * 1024;

export function extensionOf(filename) {
    const m = /\.([A-Za-z0-9]+)$/.exec(String(filename || ''));
    return m ? m[1].toLowerCase() : '';
}

// A plain-language reason, or null when the type is supported.
export function unsupportedReason(filename) {
    const ext = extensionOf(filename);
    if (FILE_TYPES[ext]) return null;
    if (ext === 'xls') return 'Older .xls files can\'t be read. Save it as .xlsx or .csv and try again.';
    if (['doc', 'docx', 'rtf', 'pages'].includes(ext)) return 'Word documents can\'t be read yet. Save it as a PDF, or paste the text.';
    if (ext === 'heic' || ext === 'heif') return 'HEIC photos can\'t be read. Take a screenshot of it, or export it as JPEG.';
    return 'That file type isn\'t supported. Use a photo, PDF, .xlsx, .csv or text file.';
}

function csvCell(v) {
    if (v === null || v === undefined) return '';
    const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function xlsxToText(buffer) {
    const sheets = await readXlsxFile(buffer);
    return sheets
        .map(({ sheet, data }) => `# Sheet: ${sheet}\n${data.map(r => r.map(csvCell).join(',')).join('\n')}`)
        .join('\n\n');
}

// → { block, chars } where chars is the text length counted against the cap.
export async function fileToBlock({ filename, buffer, maxTextChars }) {
    const ext = extensionOf(filename);
    const type = FILE_TYPES[ext];
    if (!type) throw new Error(unsupportedReason(filename));

    if (type.kind === 'image' || type.kind === 'pdf') {
        return {
            block: {
                type: type.kind === 'pdf' ? 'document' : 'image',
                source: { type: 'base64', media_type: type.mime, data: buffer.toString('base64') }
            },
            chars: 0
        };
    }
    let text = ext === 'xlsx' ? await xlsxToText(buffer) : buffer.toString('utf8');
    const truncated = text.length > maxTextChars;
    if (truncated) text = text.slice(0, maxTextChars);
    return {
        block: { type: 'text', text: `--- File: ${filename} ---\n${text}\n--- End of ${filename}${truncated ? ' (cut short: file too long)' : ''} ---` },
        chars: text.length
    };
}
