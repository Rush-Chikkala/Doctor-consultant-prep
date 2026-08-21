-- ============================================================
-- ConsultPrep AI — Supabase Schema
-- Run this entire file in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Create the consultations table
CREATE TABLE IF NOT EXISTS public.consultations (
  id                    UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id               UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  patient_name          TEXT NOT NULL,
  patient_age           INTEGER,
  patient_gender        TEXT,
  quick_history         TEXT,
  symptoms_text         TEXT,
  symptoms_chips        TEXT[]     DEFAULT '{}',
  followup_answers      JSONB      DEFAULT '[]',
  specialist_suggestions JSONB     DEFAULT '[]',
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

-- 3. RLS Policies — users can only access their own records

-- Allow users to read their own consultations
CREATE POLICY "Users can read own consultations"
  ON public.consultations
  FOR SELECT
  USING (auth.uid() = user_id);

-- Allow users to insert their own consultations
CREATE POLICY "Users can insert own consultations"
  ON public.consultations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own consultations
CREATE POLICY "Users can update own consultations"
  ON public.consultations
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow users to delete their own consultations
CREATE POLICY "Users can delete own consultations"
  ON public.consultations
  FOR DELETE
  USING (auth.uid() = user_id);

-- 4. Auto-update updated_at on row changes
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_consultation_updated
  BEFORE UPDATE ON public.consultations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================
-- Done! The app can now save and read consultation summaries.
-- ============================================================
