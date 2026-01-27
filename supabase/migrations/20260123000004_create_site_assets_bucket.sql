-- Migration: Create public 'site-assets' bucket
-- Description: Bucket for website content images (Hero, Gallery)
-- Policies: Public Read, Admin Write

-- 1. Create the bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'site-assets',
  'site-assets',
  true, -- PUBLIC: Everyone can see these images
  5242880, -- 5MB limit
  array['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- 2. Enable RLS
-- (Storage objects usually have RLS enabled by default, but policies are key)

-- 3. Policies

-- Policy: Public Read Access
CREATE POLICY "Public Read Access"
  ON storage.objects
  FOR SELECT
  USING ( bucket_id = 'site-assets' );

-- Policy: Admin Insert Access
CREATE POLICY "Admin Insert Access"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'site-assets'
    AND EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );

-- Policy: Admin Update Access
CREATE POLICY "Admin Update Access"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'site-assets'
    AND EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  )
  WITH CHECK (
    bucket_id = 'site-assets'
    AND EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );

-- Policy: Admin Delete Access
CREATE POLICY "Admin Delete Access"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'site-assets'
    AND EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );
