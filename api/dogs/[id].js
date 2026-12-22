// BreedIQ Dogs — Single dog operations
// GET: Get dog by ID
// PUT: Update dog
// DELETE: Soft-delete dog (set status to 'deceased' or hard delete)
import { requireAuth, getServiceClient, getProgramUserIds, attachSignedPhotoUrl, extractDogPhotoPath, ownsRecord, canUsePhotoUrl } from '../../lib/supabase.js';

export default async function handler(req, res) {
    const auth = await requireAuth(req, res);
    if (!auth) return;

    const supabase = getServiceClient();
    const userId = auth.user.id;
    const { id } = req.query;

    if (!id) return res.status(400).json({ error: 'Dog ID is required' });

    // Program-owner scope: caller's own user_id + active sub-breeders.
    // Used for read access across the program; writes are still gated below.
    const programUserIds = await getProgramUserIds(supabase, userId);

    // ── GET: Single dog ─────────────────────────────────────
    if (req.method === 'GET') {
        try {
            const { data: dog, error } = await supabase
                .from('dogs')
                .select('*, guardian:guardians(id, family_name, contact_name, email, phone)')
                .eq('id', id)
                .in('user_id', programUserIds)
                .single();

            if (error || !dog) {
                return res.status(404).json({ error: 'Dog not found' });
            }

            // Also fetch litters this dog is part of (across the same program scope)
            const { data: litters } = await supabase
                .from('litters')
                .select('id, breed_date, due_date, whelp_date, status, puppy_count')
                .in('user_id', programUserIds)
                .or(`dam_id.eq.${id},sire_id.eq.${id}`)
                .order('breed_date', { ascending: false });

            await attachSignedPhotoUrl(supabase, dog);

            return res.status(200).json({ dog, litters: litters || [] });
        } catch (err) {
            console.error('GET dog error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // ── PUT: Update dog ─────────────────────────────────────
    if (req.method === 'PUT') {
        try {
            // Authorization: program owners can edit their own dogs AND any
            // dogs owned by their active sub-breeders. Sub-breeders see
            // only their own dogs (their programUserIds is just [theirOwnId]).
            const { data: existing } = await supabase
                .from('dogs')
                .select('id, guardian_id, photo_url')
                .eq('id', id)
                .in('user_id', programUserIds)
                .maybeSingle();

            if (!existing) {
                return res.status(404).json({ error: 'Dog not found' });
            }

            const allowedFields = [
                'name', 'call_name', 'breed', 'sex', 'color', 'weight_lbs',
                'date_of_birth', 'status', 'role', 'is_intact',
                'embark_id', 'embark_url', 'coi_percentage', 'genetic_tests',
                'ofa_clearances', 'vet_records_current', 'vet_last_visit', 'health_notes',
                'last_heat_date', 'avg_heat_cycle_days', 'heat_status',
                'guardian_id', 'photo_url', 'pedigree_url', 'notes'
            ];

            const updates = {};
            for (const field of allowedFields) {
                if (req.body[field] !== undefined) {
                    updates[field] = req.body[field];
                }
            }

            if (Object.keys(updates).length === 0) {
                return res.status(400).json({ error: 'No valid fields to update' });
            }

            // New links must belong to the caller's program. Values already on
            // the row are left alone so re-saving a form never fails.
            if (updates.guardian_id && updates.guardian_id !== existing.guardian_id
                && !(await ownsRecord(supabase, 'guardians', updates.guardian_id, programUserIds))) {
                return res.status(400).json({ error: 'Guardian not found' });
            }
            const samePhoto = typeof updates.photo_url === 'string' && (updates.photo_url === existing.photo_url
                || (extractDogPhotoPath(updates.photo_url) !== null
                    && extractDogPhotoPath(updates.photo_url) === extractDogPhotoPath(existing.photo_url)));
            if (!samePhoto && !canUsePhotoUrl(updates.photo_url, programUserIds)) {
                return res.status(400).json({ error: 'Invalid photo URL' });
            }

            updates.updated_at = new Date().toISOString();

            const { data: dog, error } = await supabase
                .from('dogs')
                .update(updates)
                .eq('id', id)
                .in('user_id', programUserIds)
                .select()
                .single();

            if (error) {
                console.error('Update dog error:', error);
                return res.status(500).json({ error: 'Failed to update dog', details: error.message });
            }

            await attachSignedPhotoUrl(supabase, dog);

            return res.status(200).json({ success: true, dog });
        } catch (err) {
            console.error('PUT dog error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // ── DELETE: Remove dog ──────────────────────────────────
    if (req.method === 'DELETE') {
        try {
            const { hard } = req.query;

            if (hard === 'true') {
                // Hard delete
                const { error } = await supabase
                    .from('dogs')
                    .delete()
                    .eq('id', id)
                    .in('user_id', programUserIds);

                if (error) {
                    return res.status(500).json({ error: 'Failed to delete dog' });
                }
            } else {
                // Soft delete — mark as deceased
                const { error } = await supabase
                    .from('dogs')
                    .update({ status: 'retired', updated_at: new Date().toISOString() })
                    .eq('id', id)
                    .in('user_id', programUserIds);

                if (error) {
                    return res.status(500).json({ error: 'Failed to archive dog' });
                }
            }

            return res.status(200).json({ success: true });
        } catch (err) {
            console.error('DELETE dog error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
