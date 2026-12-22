-- Close two cross-tenant / privilege holes in the Data API surface.
--
-- 1. profiles: "Users can update own profile" had no column limit, so a
--    signed-in user could PATCH their own row directly and change plan,
--    stripe_customer_id or mcp_token.
-- 2. breeder_relationships: "Owners can insert relationships" only checked
--    owner_id = auth.uid(). Anyone could name any other account as their
--    sub-breeder (status defaults to 'active'), and the SELECT policies on
--    dogs and litters then exposed that account's records.
--
-- Every app write goes through /api/* with the service role, which bypasses
-- RLS and these grants, so nothing in the product depends on this access.
-- Undo: re-GRANT and recreate the policies from migration.sql.

REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.breeder_relationships FROM anon, authenticated;

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Owners can insert relationships" ON public.breeder_relationships;
DROP POLICY IF EXISTS "Owners can update relationships" ON public.breeder_relationships;
DROP POLICY IF EXISTS "Owners can delete relationships" ON public.breeder_relationships;

-- Trigger functions: never meant to be callable over /rest/v1/rpc, and
-- SECURITY DEFINER needs a pinned search_path.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;
ALTER FUNCTION public.handle_new_user() SET search_path = '';
ALTER FUNCTION public.update_updated_at() SET search_path = '';

-- Signup fires this trigger as supabase_auth_admin; make the grant explicit.
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO supabase_auth_admin;
