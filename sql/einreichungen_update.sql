-- =====================================================================
-- Update public.einreichungen:
--   1. review_note (Freitext-Begründung bei Ablehnung / Notiz zur Freigabe)
--   2. Pflicht-E-Mail-Prüfung (defensiv, damit alte Testzeilen nicht brechen)
-- =====================================================================
BEGIN;

ALTER TABLE public.einreichungen
  ADD COLUMN IF NOT EXISTS review_note text
    CHECK (review_note IS NULL OR char_length(review_note) <= 2000);

-- E-Mail-Prüfung nur für neue/geänderte Zeilen erzwingen (NOT VALID lässt alte NULL-Testzeilen bestehen)
ALTER TABLE public.einreichungen
  DROP CONSTRAINT IF EXISTS einreichungen_email_required_chk;

ALTER TABLE public.einreichungen
  ADD CONSTRAINT einreichungen_email_required_chk
  CHECK (
    submitter_email IS NOT NULL
    AND char_length(trim(submitter_email)) >= 5
    AND position('@' in submitter_email) > 1
  ) NOT VALID;

DROP POLICY IF EXISTS "einreichungen public insert pending" ON public.einreichungen;

CREATE POLICY "einreichungen public insert pending"
  ON public.einreichungen
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND consent_copyright = true
    AND submitter_email IS NOT NULL
    AND position('@' in submitter_email) > 1
  );

COMMIT;
