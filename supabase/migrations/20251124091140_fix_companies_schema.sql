/*
  # Fix Companies Schema

  1. Changes
    - Rename `logo` to `logo_url` for consistency
    - Rename `plan` to `subscription_tier` for consistency
    - Add `last_login` column to users table
    
  2. Security
    - No RLS changes needed
*/

-- Rename columns in companies table if they exist
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'companies' AND column_name = 'logo'
  ) THEN
    ALTER TABLE companies RENAME COLUMN logo TO logo_url;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'companies' AND column_name = 'plan'
  ) THEN
    ALTER TABLE companies RENAME COLUMN plan TO subscription_tier;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'last_login'
  ) THEN
    ALTER TABLE users ADD COLUMN last_login timestamptz;
  END IF;
END $$;