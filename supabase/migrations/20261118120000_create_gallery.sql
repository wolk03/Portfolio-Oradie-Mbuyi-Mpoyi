/*
  # Galerie (photos et vidéos publiées depuis /admin)

  1. Tables
    - `admins` : emails autorisés à publier
    - `gallery_items` : une publication (image, vidéo hébergée ou lien YouTube)

  2. Stockage
    - bucket public `gallery` (lecture publique, écriture réservée aux admins)

  3. Sécurité
    - lecture publique des publications marquées `published`
    - ajout / modification / suppression réservés aux admins
    - lecture des messages de contact réservée aux admins
*/

CREATE TABLE IF NOT EXISTS admins (
  email text PRIMARY KEY
);

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

INSERT INTO admins (email) VALUES ('oraclembuyi51@gmail.com') ON CONFLICT DO NOTHING;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM admins WHERE email = coalesce(auth.jwt() ->> 'email', '')
  );
$$;

CREATE TABLE IF NOT EXISTS gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'activite' CHECK (category IN ('projet', 'activite', 'evenement')),
  media_type text NOT NULL CHECK (media_type IN ('image', 'video', 'youtube')),
  media_path text,
  media_url text,
  width int,
  height int,
  taken_on date,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    (media_type = 'youtube' AND media_url IS NOT NULL)
    OR (media_type <> 'youtube' AND media_path IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS gallery_items_order_idx ON gallery_items (taken_on DESC NULLS LAST, created_at DESC);

ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published items"
  ON gallery_items FOR SELECT
  TO anon, authenticated
  USING (published OR public.is_admin());

CREATE POLICY "Admins can add items"
  ON gallery_items FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can edit items"
  ON gallery_items FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete items"
  ON gallery_items FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- Stockage des fichiers (50 Mo max par fichier)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'gallery',
  'gallery',
  true,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Admins can upload gallery files"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'gallery' AND public.is_admin());

CREATE POLICY "Admins can update gallery files"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'gallery' AND public.is_admin());

CREATE POLICY "Admins can delete gallery files"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'gallery' AND public.is_admin());

-- Les messages de contact ne sont plus lisibles par n'importe quel compte connecté
DROP POLICY IF EXISTS "Authenticated users can view messages" ON contact_messages;

CREATE POLICY "Admins can view messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (public.is_admin());
