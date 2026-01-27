/* 
  # Revamp St. Joseph's Portal Structure
  
  1. New Tables
     - `site_content`: For dynamic Hero, CTA, and other text management.
     - `gallery_items`: For the Carousel Gallery.
  
  2. Updates to `alumni_submissions`
     - Add: `designation`, `work_place`, `country`, `region`.
     - Drop: `video_file_url` (cleaning up as requested).
  
  3. Security
     - Enable RLS on new tables.
     - Add policies for public read / admin write.
*/

-- 1. Site Content Table
CREATE TABLE IF NOT EXISTS public.site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE, -- e.g., 'hero_headline', 'hero_image', 'home_cta_label'
  value text, -- text content or image URL
  type text NOT NULL CHECK (type IN ('text', 'image', 'link')),
  updated_at timestamptz DEFAULT now(),
  updated_by uuid REFERENCES auth.users(id)
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read site content
CREATE POLICY "Public can read site content"
  ON public.site_content
  FOR SELECT
  USING (true);

-- Policy: Only Admins can update site content
-- Checks admin_profiles to prevent recursion issues
CREATE POLICY "Admins can manage site content"
  ON public.site_content
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );


-- 2. Gallery Items Table
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  caption text,
  sort_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read visible gallery items"
  ON public.gallery_items
  FOR SELECT
  USING (is_visible = true);

-- Admins can see all (for managing)
CREATE POLICY "Admins can see all gallery items"
  ON public.gallery_items
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage gallery items"
  ON public.gallery_items
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.id = auth.uid()
    )
  );


-- 3. Update Alumni Submissions
ALTER TABLE public.alumni_submissions
ADD COLUMN IF NOT EXISTS designation text,
ADD COLUMN IF NOT EXISTS work_place text,
ADD COLUMN IF NOT EXISTS country text,
ADD COLUMN IF NOT EXISTS region text;

-- Drop Video Column (as requested: "REMOVE VIDEO UPLOAD OPTION COMPLETELY")
ALTER TABLE public.alumni_submissions
DROP COLUMN IF EXISTS video_file_url;
