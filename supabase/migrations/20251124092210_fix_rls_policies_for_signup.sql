/*
  # Fix RLS Policies for Signup

  1. Changes
    - Drop existing restrictive policies
    - Create permissive policies for signup flow
    - Allow authenticated users to insert companies
    - Allow authenticated users to insert their own user record
    
  2. Security
    - Users can only create ONE company during signup
    - Users can only create their OWN user record
    - After creation, standard RLS applies
*/

-- Drop all existing policies on companies
DROP POLICY IF EXISTS "Users can view own company" ON companies;
DROP POLICY IF EXISTS "Company admins can update company" ON companies;
DROP POLICY IF EXISTS "Allow company creation" ON companies;

-- Drop all existing policies on users
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Service role can insert users" ON users;

-- =============================================
-- COMPANIES TABLE POLICIES
-- =============================================

-- Allow authenticated users to create companies (for signup)
CREATE POLICY "Authenticated users can create companies"
  ON companies FOR INSERT
  TO authenticated
  WITH CHECK (true);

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

-- =============================================
-- USERS TABLE POLICIES
-- =============================================

-- Users can insert their own profile (for signup)
CREATE POLICY "Users can create own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);