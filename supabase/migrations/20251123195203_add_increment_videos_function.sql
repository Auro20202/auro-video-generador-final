/*
  # Add SQL function to increment videos used counter

  This function safely increments the videos_used counter for a company
*/

CREATE OR REPLACE FUNCTION increment_videos_used(company_uuid UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE companies
  SET videos_used = COALESCE(videos_used, 0) + 1
  WHERE id = company_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
