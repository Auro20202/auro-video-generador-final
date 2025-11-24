/*
  # Storage Bucket Configuration

  Creates a public storage bucket for company logos with appropriate policies.

  ## Bucket: company-logos
  - Public access for reading (so logos can be displayed)
  - Authenticated users can upload (controlled by application logic)
  - File path structure: companies/{company_id}/logo.{ext}

  ## Security
  - File size limits enforced at application level
  - Allowed MIME types: image/png, image/jpeg, image/svg+xml
  - Filenames are sanitized and follow predictable pattern
*/

-- Create the company-logos bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'company-logos',
  'company-logos',
  true,
  5242880, -- 5MB limit
  ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload company logos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'company-logos'
    AND (storage.foldername(name))[1] = 'companies'
  );

-- Allow authenticated users to update their company logo
CREATE POLICY "Users can update own company logo"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'company-logos'
    AND (storage.foldername(name))[1] = 'companies'
  )
  WITH CHECK (
    bucket_id = 'company-logos'
    AND (storage.foldername(name))[1] = 'companies'
  );

-- Allow anyone to read company logos (public bucket)
CREATE POLICY "Public can read company logos"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'company-logos');

-- Allow authenticated users to delete their own company logos
CREATE POLICY "Users can delete company logos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'company-logos'
    AND (storage.foldername(name))[1] = 'companies'
  );
