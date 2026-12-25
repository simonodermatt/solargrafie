-- =====================================================================
-- Moderierte Einreichungs-Warteschlange (Stufe 2: "Standort einreichen")
-- Sicher & entkoppelt von public.solargrafien:
--   - anon / Besucher können NUR einfügen (status = 'pending'),
--     aber NICHTS lesen, ändern oder löschen (kein E-Mail-/Spam-Leak!).
--   - Nur Admins (public.ist_admin()) sehen, prüfen, übernehmen oder löschen.
-- =====================================================================
BEGIN;

CREATE TABLE IF NOT EXISTS public.einreichungen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'rejected')),
  titel text NOT NULL
    CHECK (char_length(trim(titel)) BETWEEN 2 AND 120),
  lat double precision NOT NULL
    CHECK (lat BETWEEN -90 AND 90),
  lng double precision NOT NULL
    CHECK (lng BETWEEN -180 AND 180),
  coords_fuzzed boolean NOT NULL DEFAULT false,
  placed date,
  opened date,
  kamera text CHECK (kamera IS NULL OR char_length(kamera) <= 120),
  fotopapier text CHECK (fotopapier IS NULL OR char_length(fotopapier) <= 120),
  owner_name text CHECK (owner_name IS NULL OR char_length(owner_name) <= 120),
  submitter_email text CHECK (submitter_email IS NULL OR char_length(submitter_email) <= 180),
  notiz text CHECK (notiz IS NULL OR char_length(notiz) <= 1500),
  -- Bereits im Browser auf max. 1200px WebP komprimiert & EXIF/GPS-frei
  bild_data text CHECK (
    bild_data IS NULL
    OR (bild_data LIKE 'data:image/webp;base64,%' AND char_length(bild_data) <= 700000)
  ),
  consent_copyright boolean NOT NULL DEFAULT false
    CHECK (consent_copyright = true),
  reviewed_at timestamptz,
  reviewed_by text,
  CONSTRAINT einreichungen_dates_chk
    CHECK (opened IS NULL OR placed IS NULL OR opened >= placed)
);

CREATE INDEX IF NOT EXISTS idx_einreichungen_status_created
  ON public.einreichungen (status, created_at DESC);

ALTER TABLE public.einreichungen ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.einreichungen FROM anon;
GRANT INSERT (
  titel, lat, lng, coords_fuzzed, placed, opened,
  kamera, fotopapier, owner_name, submitter_email,
  notiz, bild_data, consent_copyright
) ON public.einreichungen TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.einreichungen TO authenticated;

DROP POLICY IF EXISTS "einreichungen public insert pending" ON public.einreichungen;
DROP POLICY IF EXISTS "einreichungen admin select"          ON public.einreichungen;
DROP POLICY IF EXISTS "einreichungen admin update"          ON public.einreichungen;
DROP POLICY IF EXISTS "einreichungen admin delete"          ON public.einreichungen;

-- Jeder darf genau eine neue Warteschlangen-Einreichung (status = 'pending') anlegen
CREATE POLICY "einreichungen public insert pending"
  ON public.einreichungen
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'pending' AND consent_copyright = true);

-- Nur echte Admins dürfen Einreichungen sehen, bearbeiten oder löschen
CREATE POLICY "einreichungen admin select"
  ON public.einreichungen
  FOR SELECT
  TO authenticated
  USING (public.ist_admin());

CREATE POLICY "einreichungen admin update"
  ON public.einreichungen
  FOR UPDATE
  TO authenticated
  USING (public.ist_admin())
  WITH CHECK (public.ist_admin());

CREATE POLICY "einreichungen admin delete"
  ON public.einreichungen
  FOR DELETE
  TO authenticated
  USING (public.ist_admin());

COMMIT;
