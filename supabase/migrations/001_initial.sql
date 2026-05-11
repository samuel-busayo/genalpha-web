-- =====================================================
-- GenAlpha EdTech — Phase 1 Initial Migration
-- Run this in your Supabase SQL editor or via CLI
-- =====================================================

-- Enable UUID generation (already available in Supabase by default)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────────
-- 1. USERS (Admin accounts — NOT Supabase Auth)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.users (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT        UNIQUE NOT NULL,
  password_hash TEXT        NOT NULL,
  role          TEXT        NOT NULL DEFAULT 'admin',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Only service_role can access users table (passwords!)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_only" ON public.users
  USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────
-- 2. POSTS (Blog content)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.posts (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT        NOT NULL,
  slug        TEXT        UNIQUE NOT NULL,
  content     TEXT,
  published   BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Public read for published posts
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_published" ON public.posts
  FOR SELECT USING (published = TRUE);
CREATE POLICY "service_role_all" ON public.posts
  USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────
-- 3. LEADS (Contact / download form captures)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.leads (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  phone       TEXT,
  source      TEXT        NOT NULL DEFAULT 'website',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Leads: public insert (form submission), service_role reads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_insert_leads" ON public.leads
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "service_role_read_leads" ON public.leads
  FOR SELECT USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────
-- 4. SOFTWARE_ASSETS (Upload registry)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.software_assets (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT        NOT NULL,
  version     TEXT        NOT NULL,
  file_url    TEXT        NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Public read, service_role write
ALTER TABLE public.software_assets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_assets" ON public.software_assets
  FOR SELECT USING (TRUE);
CREATE POLICY "service_role_write_assets" ON public.software_assets
  USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────
-- 5. UPDATED_AT TRIGGER (auto-update timestamp)
-- ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER posts_updated_at
  BEFORE UPDATE ON public.posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER software_assets_updated_at
  BEFORE UPDATE ON public.software_assets
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
