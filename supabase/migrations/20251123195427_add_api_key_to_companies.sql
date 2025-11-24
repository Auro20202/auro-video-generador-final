/*
  # Add API Key for external integrations

  Adds api_key field to companies table for REST API authentication
*/

ALTER TABLE companies
ADD COLUMN IF NOT EXISTS api_key TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex');

CREATE INDEX IF NOT EXISTS idx_companies_api_key ON companies(api_key);

UPDATE companies
SET api_key = encode(gen_random_bytes(32), 'hex')
WHERE api_key IS NULL;
