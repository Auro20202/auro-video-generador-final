/*
  # Fix Companies RLS policies

  The INSERT policy needs WITH CHECK clause to allow signup.
*/

DROP POLICY IF EXISTS "Allow company creation" ON companies;

CREATE POLICY "Allow company creation"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);
