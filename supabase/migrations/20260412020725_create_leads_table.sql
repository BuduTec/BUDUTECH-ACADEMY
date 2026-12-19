
-- BuduTech V1.0 - Migration: 001_create_leads_table

CREATE TABLE IF NOT EXISTS public.leads (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT        NOT NULL
                            CHECK (char_length(name) >= 2 AND char_length(name) <= 100),
  email         TEXT        NOT NULL
                            CHECK (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  business_need TEXT        NOT NULL
                            CHECK (char_length(business_need) >= 20 AND char_length(business_need) <= 500),
  ip_address    INET,
  user_agent    TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  reviewed      BOOLEAN     DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_email_idx ON public.leads (email);
CREATE INDEX IF NOT EXISTS leads_reviewed_idx ON public.leads (reviewed);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_insert_only"
  ON public.leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "authenticated_full_access"
  ON public.leads
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
