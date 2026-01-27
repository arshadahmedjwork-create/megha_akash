/*
  # Add Professional Details
  
  1. Add new columns to alumni_submissions table:
     - designation (text)
     - work_place (text)
     - country (text)
*/

ALTER TABLE public.alumni_submissions
ADD COLUMN IF NOT EXISTS designation text,
ADD COLUMN IF NOT EXISTS work_place text,
ADD COLUMN IF NOT EXISTS country text;
