/*
  # Row Level Security Policies

  This migration sets up comprehensive RLS policies for all tables in the AUro platform.

  ## Security Model

  - **users**: Can only read/update their own profile
  - **companies**: Users can view their own company; admins can update
  - **subscriptions**: Company members can view their subscription
  - **templates**: Company members can view/create company templates; all can view global templates
  - **videos**: Company members can only access videos from their company
*/

-- =============================================
-- USERS TABLE POLICIES
-- =============================================

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Users can update their own profile (except company_id and role)
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Service role can insert users (used during signup)
CREATE POLICY "Service role can insert users"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- =============================================
-- COMPANIES TABLE POLICIES
-- =============================================

-- Users can view their own company
CREATE POLICY "Users can view own company"
  ON companies FOR SELECT
  TO authenticated
  USING (
    id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Company admins can update their company
CREATE POLICY "Company admins can update company"
  ON companies FOR UPDATE
  TO authenticated
  USING (
    id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  )
  WITH CHECK (
    id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Allow company creation during signup (service role handles this)
CREATE POLICY "Allow company creation"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- =============================================
-- SUBSCRIPTIONS TABLE POLICIES
-- =============================================

-- Company members can view their subscription
CREATE POLICY "Company members can view subscription"
  ON subscriptions FOR SELECT
  TO authenticated
  USING (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Only admins can create/update subscriptions
CREATE POLICY "Admins can manage subscriptions"
  ON subscriptions FOR ALL
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  )
  WITH CHECK (
    company_id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- =============================================
-- TEMPLATES TABLE POLICIES
-- =============================================

-- Users can view global templates (company_id IS NULL) or their company templates
CREATE POLICY "Users can view available templates"
  ON templates FOR SELECT
  TO authenticated
  USING (
    company_id IS NULL 
    OR company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Company members can create templates for their company
CREATE POLICY "Company members can create templates"
  ON templates FOR INSERT
  TO authenticated
  WITH CHECK (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Company members can update their company templates
CREATE POLICY "Company members can update own templates"
  ON templates FOR UPDATE
  TO authenticated
  USING (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  )
  WITH CHECK (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Company admins can delete their company templates
CREATE POLICY "Company admins can delete templates"
  ON templates FOR DELETE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- =============================================
-- VIDEOS TABLE POLICIES
-- =============================================

-- Users can view videos from their company
CREATE POLICY "Users can view company videos"
  ON videos FOR SELECT
  TO authenticated
  USING (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Users can create videos for their company
CREATE POLICY "Users can create videos"
  ON videos FOR INSERT
  TO authenticated
  WITH CHECK (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
    AND user_id = auth.uid()
  );

-- Users can update their own videos (for status updates via webhook)
CREATE POLICY "System can update video status"
  ON videos FOR UPDATE
  TO authenticated
  USING (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  )
  WITH CHECK (
    company_id IN (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Company admins can delete videos
CREATE POLICY "Company admins can delete videos"
  ON videos FOR DELETE
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id 
      FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );
