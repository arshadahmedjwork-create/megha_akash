/*
  # Fix Column Drop
  
  1. Drop `video_path` instead of `video_file_url` (name mismatch correction).
*/

ALTER TABLE public.alumni_submissions
DROP COLUMN IF EXISTS video_path;
