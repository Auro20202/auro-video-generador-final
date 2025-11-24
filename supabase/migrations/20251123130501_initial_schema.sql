/*
  # AUro Platform - Initial Database Schema

  This migration creates the foundational schema for the AUro video generation platform.

  ## Tables Created

  1. **companies**
     - `id` (uuid, PK) - Unique company identifier
     - `created_at` (timestamptz) - When the company was registered
     - `name` (text) - Company name
     - `logo` (text) - URL to company logo in Supabase Storage
     - `colors` (jsonb) - Brand color palette: {primary, secondary, accent}
     - `voice` (text) - Preferred voice for video generation
     - `plan` (text) - Subscription plan tier (starter, pro, business, enterprise)

  2. **users**
     - `id` (uuid, PK) - References auth.users(id)
     - `email` (text, unique) - User email address
     - `role` (text) - User role within company (admin, user, viewer)
     - `company_id` (uuid, FK) - References companies(id)
     - `created_at` (timestamptz) - When the user was created

  3. **subscriptions**
     - `id` (uuid, PK) - Unique subscription identifier
     - `company_id` (uuid, FK) - References companies(id)
     - `plan` (text) - Plan name
     - `start_date` (timestamptz) - Subscription start date
     - `end_date` (timestamptz) - Subscription end date
     - `videos_limit` (int) - Monthly video generation limit

  4. **templates**
     - `id` (uuid, PK) - Unique template identifier
     - `created_at` (timestamptz) - When the template was created
     - `company_id` (uuid, FK) - References companies(id), NULL for global templates
     - `name` (text) - Template name
     - `colors` (jsonb) - Template-specific color overrides
     - `logo` (text) - Template-specific logo URL
     - `voice` (text) - Template-specific voice
     - `structure` (jsonb) - Template structure definition

  5. **videos**
     - `id` (int, PK) - Auto-incrementing video identifier
     - `created_at` (timestamptz) - When the video was created
     - `user_id` (uuid, FK) - References users(id)
     - `company_id` (uuid, FK) - References companies(id)
     - `inputs` (jsonb) - User inputs for video generation
     - `plantilla_id` (uuid, FK) - References templates(id)
     - `status` (text) - Video generation status (pending, processing, completed, failed)
     - `result_url` (text) - URL to the completed video

  ## Security

  - Row Level Security (RLS) is enabled on all tables
  - Policies are defined in separate migration file for clarity
  - Foreign key constraints ensure data integrity
  - Indexes are created for performance optimization
*/

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now() NOT NULL,
  name text NOT NULL,
  logo text,
  colors jsonb DEFAULT '{"primary": "#3b82f6", "secondary": "#64748b", "accent": "#3b82f6"}'::jsonb,
  voice text DEFAULT 'default',
  plan text DEFAULT 'starter' NOT NULL CHECK (plan IN ('starter', 'pro', 'business', 'enterprise'))
);

-- Create users table (extends auth.users)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  role text DEFAULT 'user' NOT NULL CHECK (role IN ('admin', 'user', 'viewer')),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Create subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  plan text NOT NULL CHECK (plan IN ('starter', 'pro', 'business', 'enterprise')),
  start_date timestamptz DEFAULT now() NOT NULL,
  end_date timestamptz NOT NULL,
  videos_limit int NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now() NOT NULL,
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  colors jsonb,
  logo text,
  voice text,
  structure jsonb NOT NULL
);

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id serial PRIMARY KEY,
  created_at timestamptz DEFAULT now() NOT NULL,
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  inputs jsonb NOT NULL,
  plantilla_id uuid REFERENCES templates(id) ON DELETE SET NULL,
  status text DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  result_url text,
  thumbnail_url text
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_company_id ON users(company_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_subscriptions_company_id ON subscriptions(company_id);
CREATE INDEX IF NOT EXISTS idx_templates_company_id ON templates(company_id);
CREATE INDEX IF NOT EXISTS idx_videos_company_id ON videos(company_id);
CREATE INDEX IF NOT EXISTS idx_videos_user_id ON videos(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_status ON videos(status);
CREATE INDEX IF NOT EXISTS idx_videos_created_at ON videos(created_at DESC);

-- Enable Row Level Security
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

-- Add helpful comments
COMMENT ON TABLE companies IS 'Stores company information including branding (logo, colors) and subscription plan';
COMMENT ON TABLE users IS 'User profiles linked to auth.users, associated with a company';
COMMENT ON TABLE subscriptions IS 'Company subscription details including plan limits';
COMMENT ON TABLE templates IS 'Video templates - can be company-specific or global (NULL company_id)';
COMMENT ON TABLE videos IS 'Generated videos with status tracking and result URLs';

COMMENT ON COLUMN companies.colors IS 'JSON object with primary, secondary, and accent color hex values';
COMMENT ON COLUMN templates.structure IS 'JSON definition of template scenes, transitions, and placeholders';
COMMENT ON COLUMN videos.inputs IS 'JSON object containing user-provided content for video generation';
COMMENT ON COLUMN videos.status IS 'Current status: pending (queued), processing (rendering), completed (ready), failed (error)';
