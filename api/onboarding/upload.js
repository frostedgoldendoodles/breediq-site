// BreedIQ Onboarding — File Upload
// Accepts file uploads, stores in Supabase Storage, records in files table
import { requireAuth, getServiceClient } from '../../lib/supabase.js';
import { FILE_TYPES, MAX_UPLOAD_BYTES, extensionOf, unsupportedReason } from '../../lib/onboarding/read-file.js';

// The raw client filename used to be interpolated straight into the storage
// key (`${userId}/${Date.now()}_${filename}`), so path segments in it could
// walk outside the caller's own prefix. Keep the original name for display,
// but build the key from a scrubbed basename.
export function safeBaseName(filename) {
    const base = String(filename).split(/[\\/]/).pop() || 'upload';
    const clean = base.replace(/[^A-Za-z0-9._-]/g, '_').replace(/^\.+/, '') || 'upload';
    if (clean.length <= 100) return clean;
    // Trim the middle, not the extension: the extension decides how it's read.
    const ext = extensionOf(clean);
    return ext ? `${clean.slice(0, 99 - ext.length)}.${ext}` : clean.slice(0, 100);
}

export const config = {
    api: {
        bodyParser: {
            sizeLimit: '4.5mb'
        }
    }
};

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const auth = await requireAuth(req, res);
    if (!auth) return;

    try {
        const { filename, content } = req.body || {};

        if (!filename || typeof filename !== 'string' || !content) {
            return res.status(400).json({ error: 'filename and content (base64) are required' });
        }

        const cleanName = safeBaseName(filename);
        const type = FILE_TYPES[extensionOf(cleanName)];
        if (!type) {
            return res.status(415).json({ error: unsupportedReason(cleanName) });
        }

        const supabase = getServiceClient();
        const userId = auth.user.id;
        const fileBuffer = Buffer.from(content, 'base64');
        if (fileBuffer.length === 0) return res.status(400).json({ error: 'Empty file' });
        if (fileBuffer.length > MAX_UPLOAD_BYTES) {
            return res.status(413).json({ error: 'That file is over the 3 MB limit. Split it up, or paste the text.' });
        }

        // Storage key is fully server-constructed.
        const storagePath = `${userId}/${Date.now()}_${cleanName}`;
        const { error: uploadError } = await supabase.storage
            .from('uploads')
            .upload(storagePath, fileBuffer, {
                contentType: type.mime,
                upsert: false
            });

        if (uploadError) {
            console.error('Onboarding upload failed:', uploadError);
            return res.status(500).json({ error: 'File upload failed' });
        }

        // Record file in database
        const { data: fileRecord, error: dbError } = await supabase
            .from('files')
            .insert({
                user_id: userId,
                filename: cleanName,
                file_type: type.kind,
                mime_type: type.mime,
                file_size: fileBuffer.length,
                storage_path: storagePath,
                processing_status: 'pending',
                purpose: 'onboarding'
            })
            .select()
            .single();

        if (dbError) {
            console.error('Onboarding file record failed:', dbError);
            return res.status(500).json({ error: 'Failed to save file record' });
        }

        return res.status(200).json({
            success: true,
            file: {
                id: fileRecord.id,
                filename: fileRecord.filename,
                type: fileRecord.file_type,
                size: fileRecord.file_size,
                status: 'pending'
            }
        });
    } catch (err) {
        console.error('Upload error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
