-- ============================================================
-- Family Card 2.0 — Database Schema
-- ============================================================
-- Run in Supabase SQL Editor or via seed.mjs
-- ============================================================

-- ============================================================
-- 1. ROLES TABLE — Role hierarchy & management permissions
-- ============================================================
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  label_en TEXT NOT NULL,
  label_bn TEXT NOT NULL,
  hierarchy_level INT NOT NULL,
  can_manage_roles TEXT[] DEFAULT '{}',
  scope TEXT NOT NULL DEFAULT 'national'
    CHECK (scope IN ('national', 'district', 'upazila')),
  description_en TEXT,
  description_bn TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_roles_name ON roles(name);

-- ============================================================
-- 2. USERS TABLE — All system users
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL CHECK (role IN (
    'super_admin', 'secretary', 'director', 'analyst',
    'dc', 'uno', 'sso', 'tcb_manager', 'field_officer', 'beneficiary'
  )),
  avatar_url TEXT,
  district_id INT,
  upazila_id INT,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  managed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_district ON users(district_id);
CREATE INDEX IF NOT EXISTS idx_users_upazila ON users(district_id, upazila_id);
CREATE INDEX IF NOT EXISTS idx_users_created_by ON users(created_by);
CREATE INDEX IF NOT EXISTS idx_users_managed_by ON users(managed_by);

-- ============================================================
-- 3. ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Roles table: readable by all, writable by service role
DROP POLICY IF EXISTS "Allow anon select roles" ON roles;
CREATE POLICY "Allow anon select roles" ON roles
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Service role full access roles" ON roles;
CREATE POLICY "Service role full access roles" ON roles
  FOR ALL USING (true);

-- Users table: readable by all (for login), writable by service role
DROP POLICY IF EXISTS "Users can read own profile" ON users;
DROP POLICY IF EXISTS "Super admin full access" ON users;
DROP POLICY IF EXISTS "Allow anon select" ON users;
DROP POLICY IF EXISTS "Allow anon insert" ON users;
DROP POLICY IF EXISTS "Allow anon select users" ON users;
DROP POLICY IF EXISTS "Allow anon insert users" ON users;
DROP POLICY IF EXISTS "Service role full access users" ON users;

CREATE POLICY "Allow anon select users" ON users
  FOR SELECT USING (true);

CREATE POLICY "Allow anon insert users" ON users
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role full access users" ON users
  FOR ALL USING (true);

-- ============================================================
-- 4. SEED: ROLES (10 roles with hierarchy)
-- ============================================================
-- Hierarchy: top=1, bottom=9. can_manage_roles = which roles this role can create/edit/deactivate
-- scope: national (no geo limit), district (limited to own district), upazila (limited to own upazila)

INSERT INTO roles (name, label_en, label_bn, hierarchy_level, can_manage_roles, scope, description_en, description_bn) VALUES
(
  'super_admin',
  'Super Admin',
  'সুপার অ্যাডমিন',
  1,
  ARRAY['secretary','director','analyst','dc','uno','sso','tcb_manager','field_officer','beneficiary'],
  'national',
  'Full system access. Can manage all users and settings.',
  'সম্পূর্ণ সিস্টেম অ্যাক্সেস। সকল ব্যবহারকারী ও সেটিংস পরিচালনা করতে পারেন।'
),
(
  'secretary',
  'Secretary',
  'সচিব',
  2,
  ARRAY['director','analyst','dc'],
  'national',
  'Ministry-level oversight. Manages directors and DCs.',
  'মন্ত্রণালয় পর্যায়ের তত্ত্বাবধান। পরিচালক ও ডিসি পরিচালনা করেন।'
),
(
  'director',
  'Director',
  'পরিচালক',
  3,
  ARRAY['analyst','dc','uno','tcb_manager'],
  'national',
  'Directorate-level management. Manages analysts, DCs, UNOs, and TCB managers.',
  'পরিদপ্তর পর্যায়ের ব্যবস্থাপনা। বিশ্লেষক, ডিসি, ইউএনও ও টিসিবি ম্যানেজার পরিচালনা করেন।'
),
(
  'dc',
  'Deputy Commissioner (DC)',
  'জেলা প্রশাসক (ডিসি)',
  4,
  ARRAY['uno','sso','tcb_manager','field_officer'],
  'district',
  'District head. Manages all officers within the district.',
  'জেলা প্রধান। জেলার সকল কর্মকর্তা পরিচালনা করেন।'
),
(
  'uno',
  'Upazila Executive Officer (UNO)',
  'উপজেলা নির্বাহী অফিসার (ইউএনও)',
  5,
  ARRAY['sso','field_officer'],
  'upazila',
  'Upazila head. Manages SSOs and field officers in the upazila.',
  'উপজেলা প্রধান। উপজেলার এসএসও ও মাঠ কর্মকর্তা পরিচালনা করেন।'
),
(
  'tcb_manager',
  'TCB Manager',
  'টিসিবি ম্যানেজার',
  5,
  ARRAY['field_officer'],
  'district',
  'Trading Corporation of Bangladesh district manager. Manages field officers for TCB distribution.',
  'ট্রেডিং কর্পোরেশন জেলা ম্যানেজার। টিসিবি বিতরণের জন্য মাঠ কর্মকর্তা পরিচালনা করেন।'
),
(
  'sso',
  'Social Service Officer (SSO)',
  'সমাজসেবা কর্মকর্তা (এসএসও)',
  6,
  ARRAY['field_officer'],
  'upazila',
  'Upazila social service officer. Manages field officers.',
  'উপজেলা সমাজসেবা কর্মকর্তা। মাঠ কর্মকর্তা পরিচালনা করেন।'
),
(
  'analyst',
  'Analyst',
  'বিশ্লেষক',
  7,
  ARRAY[]::TEXT[],
  'national',
  'Read-only analytics access. Cannot manage users.',
  'শুধুমাত্র পড়ার জন্য বিশ্লেষণ অ্যাক্সেস। ব্যবহারকারী পরিচালনা করতে পারেন না।'
),
(
  'field_officer',
  'Field Officer',
  'মাঠ কর্মকর্তা',
  8,
  ARRAY[]::TEXT[],
  'upazila',
  'Field-level data collection and verification.',
  'মাঠ পর্যায়ে তথ্য সংগ্রহ ও যাচাই।'
),
(
  'beneficiary',
  'Beneficiary',
  'সুবিধাভোগী',
  9,
  ARRAY[]::TEXT[],
  'upazila',
  'Program beneficiary. View-only access to own data.',
  'কর্মসূচির সুবিধাভোগী। শুধুমাত্র নিজের তথ্য দেখতে পারেন।'
)
ON CONFLICT (name) DO NOTHING;

-- ============================================================
-- 5. SEED: DUMMY USERS (10 users, password: FamilyCard2026!)
-- ============================================================
-- bcrypt hash of 'FamilyCard2026!' with 10 rounds:
-- $2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q

INSERT INTO users (email, password_hash, full_name, phone, role, district_id, upazila_id) VALUES
(
  'superadmin@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'মো. রফিকুল ইসলাম',
  '+8801711000001',
  'super_admin',
  NULL,
  NULL
),
(
  'secretary@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'ড. ফারহানা আহমেদ',
  '+8801711000002',
  'secretary',
  NULL,
  NULL
),
(
  'director@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'কামাল হোসেন',
  '+8801711000003',
  'director',
  NULL,
  NULL
),
(
  'analyst@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'নুসরাত জাহান',
  '+8801711000004',
  'analyst',
  NULL,
  NULL
),
(
  'dc@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'মো. শহীদুল আলম',
  '+8801711000005',
  'dc',
  1,
  NULL
),
(
  'uno@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'ফাতেমা বেগম',
  '+8801711000006',
  'uno',
  1,
  1
),
(
  'sso@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'আব্দুল করিম',
  '+8801711000007',
  'sso',
  1,
  1
),
(
  'tcb@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'শামসুল হক',
  '+8801711000008',
  'tcb_manager',
  1,
  NULL
),
(
  'officer@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'রহিম উদ্দিন',
  '+8801711000009',
  'field_officer',
  1,
  1
),
(
  'beneficiary@familycard.gov.bd',
  '$2b$10$xUBKEEvKydXZz6mYh.wBZ.bEQAktnI8vUlLjnewYY8lJfex362O4q',
  'আমিনা খাতুন',
  '+8801711000010',
  'beneficiary',
  1,
  1
)
ON CONFLICT (email) DO NOTHING;

-- ============================================================
-- 6. VERIFY
-- ============================================================
-- SELECT name, label_en, hierarchy_level, can_manage_roles, scope FROM roles ORDER BY hierarchy_level;
-- SELECT email, full_name, role, district_id, upazila_id, is_active FROM users ORDER BY created_at;
