-- Photo storage bucket for the anniversary album
INSERT INTO storage.buckets (id, name, public)
VALUES ('photos', 'photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Public read access for album photos
DROP POLICY IF EXISTS "Album photos read" ON storage.objects;
CREATE POLICY "Album photos read" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'photos');

-- Upload access (PIN protected at app level)
DROP POLICY IF EXISTS "Album photos upload" ON storage.objects;
CREATE POLICY "Album photos upload" ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'photos');

-- Delete access for cleaning up uploads
DROP POLICY IF EXISTS "Album photos delete" ON storage.objects;
CREATE POLICY "Album photos delete" ON storage.objects
  FOR DELETE
  TO anon, authenticated
  USING (bucket_id = 'photos');
