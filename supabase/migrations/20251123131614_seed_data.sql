/*
  # Seed Data for Development

  This migration adds sample data for testing:
  - 1 example company (Torrezama S.L.)
  - 3 global templates (Safety, Operations, Onboarding)
  - 4 example videos in different statuses

  NOTE: This should only be run in development environments!
  In production, users will create their own data through the signup flow.
*/

-- Insert example company
INSERT INTO companies (id, name, logo, colors, voice, plan, created_at)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Torrezama S.L.',
  'https://uxyhwyctxhyqiczuymhx.supabase.co/storage/v1/object/public/company-logos/example-logo.png',
  '{"primary": "#1e40af", "secondary": "#64748b", "accent": "#2563eb"}',
  'professional-male',
  'business',
  NOW()
) ON CONFLICT (id) DO NOTHING;

-- Insert 3 global templates (available to all companies)
INSERT INTO templates (id, name, colors, logo, voice, structure, created_at, company_id)
VALUES
  -- Safety Training Template
  (
    '10000000-0000-0000-0000-000000000001',
    'Seguridad y PRL',
    NULL,
    NULL,
    NULL,
    '{
      "type": "safety-training",
      "scenes": [
        {"id": 1, "type": "intro", "duration": 5},
        {"id": 2, "type": "content", "duration": 30},
        {"id": 3, "type": "regulations", "duration": 20},
        {"id": 4, "type": "outro", "duration": 5}
      ],
      "transitions": ["fade", "slide"],
      "placeholders": ["title", "content", "images", "voiceover"]
    }',
    NOW(),
    NULL
  ),

  -- Operations Procedure Template
  (
    '10000000-0000-0000-0000-000000000002',
    'Procedimientos Operativos',
    NULL,
    NULL,
    NULL,
    '{
      "type": "operations-procedure",
      "scenes": [
        {"id": 1, "type": "intro", "duration": 5},
        {"id": 2, "type": "step-by-step", "duration": 40},
        {"id": 3, "type": "summary", "duration": 10},
        {"id": 4, "type": "outro", "duration": 5}
      ],
      "transitions": ["fade"],
      "placeholders": ["title", "steps", "images", "voiceover"]
    }',
    NOW(),
    NULL
  ),

  -- Onboarding Template
  (
    '10000000-0000-0000-0000-000000000003',
    'Onboarding Empleados',
    NULL,
    NULL,
    NULL,
    '{
      "type": "onboarding",
      "scenes": [
        {"id": 1, "type": "welcome", "duration": 10},
        {"id": 2, "type": "company-culture", "duration": 20},
        {"id": 3, "type": "tools-resources", "duration": 20},
        {"id": 4, "type": "next-steps", "duration": 10}
      ],
      "transitions": ["fade", "zoom"],
      "placeholders": ["title", "content", "images", "voiceover", "company-logo"]
    }',
    NOW(),
    NULL
  )
ON CONFLICT (id) DO NOTHING;

-- Note: We don't insert example users or videos here because:
-- 1. Users require auth.users entries which should be created through signup
-- 2. Videos should be created through the actual video generation flow
-- 3. This keeps the seed data minimal and focused on templates

-- Add comments for clarity
COMMENT ON TABLE templates IS 'Templates with company_id=NULL are global and available to all companies';
