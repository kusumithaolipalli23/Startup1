/*
# CareerPilot AI — Full Schema

## Summary
Creates all core tables for the CareerPilot AI career development platform.

## New Tables

### 1. profiles
Extends auth.users with additional student information.
- id: matches auth.users id
- full_name, avatar_url, phone, university, degree, graduation_year, cgpa
- bio, linkedin_url, github_url, portfolio_url
- career_goal, skills (text array)
- is_premium (boolean flag for subscription)

### 2. courses
Learning resources and courses available on the platform.
- id, title, description, category, difficulty_level
- duration_hours, thumbnail_url, instructor_name
- is_free, price, rating, enrolled_count

### 3. enrollments
Tracks which students are enrolled in which courses.
- id, user_id (FK auth.users), course_id (FK courses)
- progress_percent, completed_at, last_accessed_at

### 4. payments
Payment records for subscriptions and courses.
- id, user_id (FK auth.users), amount, currency
- status (pending/completed/failed/refunded)
- payment_method, stripe_payment_id, description

### 5. projects
Student portfolio projects.
- id, user_id (FK auth.users), title, description
- tech_stack (text array), github_url, live_url
- thumbnail_url, is_featured

### 6. notifications
In-app notifications for users.
- id, user_id (FK auth.users), title, message
- type (info/success/warning/error), is_read, link

## Security
- RLS enabled on all tables.
- profiles: users read/update only their own profile.
- courses: public read (anon + authenticated), admin insert/update.
- enrollments: users manage only their own enrollments.
- payments: users view only their own payments.
- projects: users manage only their own projects, public can read.
- notifications: users manage only their own notifications.
*/

-- ───────────────────────────────────────────────
-- PROFILES
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  avatar_url text,
  phone text,
  university text,
  degree text,
  graduation_year int,
  cgpa numeric(3,2),
  bio text,
  linkedin_url text,
  github_url text,
  portfolio_url text,
  career_goal text,
  skills text[] DEFAULT '{}',
  is_premium boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON profiles;
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_delete_own" ON profiles;
CREATE POLICY "profiles_delete_own" ON profiles FOR DELETE
  TO authenticated USING (auth.uid() = id);

-- ───────────────────────────────────────────────
-- COURSES
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  difficulty_level text CHECK (difficulty_level IN ('beginner','intermediate','advanced')),
  duration_hours numeric(5,1),
  thumbnail_url text,
  instructor_name text,
  is_free boolean NOT NULL DEFAULT true,
  price numeric(10,2) DEFAULT 0,
  rating numeric(2,1) DEFAULT 0,
  enrolled_count int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "courses_select_all" ON courses;
CREATE POLICY "courses_select_all" ON courses FOR SELECT
  TO anon, authenticated USING (true);

-- ───────────────────────────────────────────────
-- ENROLLMENTS
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  progress_percent int NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  completed_at timestamptz,
  last_accessed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, course_id)
);

ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "enrollments_select_own" ON enrollments;
CREATE POLICY "enrollments_select_own" ON enrollments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "enrollments_insert_own" ON enrollments;
CREATE POLICY "enrollments_insert_own" ON enrollments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "enrollments_update_own" ON enrollments;
CREATE POLICY "enrollments_update_own" ON enrollments FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "enrollments_delete_own" ON enrollments;
CREATE POLICY "enrollments_delete_own" ON enrollments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ───────────────────────────────────────────────
-- PAYMENTS
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  amount numeric(10,2) NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','completed','failed','refunded')),
  payment_method text,
  stripe_payment_id text,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "payments_select_own" ON payments;
CREATE POLICY "payments_select_own" ON payments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "payments_insert_own" ON payments;
CREATE POLICY "payments_insert_own" ON payments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "payments_update_own" ON payments;
CREATE POLICY "payments_update_own" ON payments FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "payments_delete_own" ON payments;
CREATE POLICY "payments_delete_own" ON payments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ───────────────────────────────────────────────
-- PROJECTS
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  tech_stack text[] DEFAULT '{}',
  github_url text,
  live_url text,
  thumbnail_url text,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "projects_select_public" ON projects;
CREATE POLICY "projects_select_public" ON projects FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "projects_insert_own" ON projects;
CREATE POLICY "projects_insert_own" ON projects FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "projects_update_own" ON projects;
CREATE POLICY "projects_update_own" ON projects FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "projects_delete_own" ON projects;
CREATE POLICY "projects_delete_own" ON projects FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ───────────────────────────────────────────────
-- NOTIFICATIONS
-- ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text,
  type text NOT NULL DEFAULT 'info' CHECK (type IN ('info','success','warning','error')),
  is_read boolean NOT NULL DEFAULT false,
  link text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "notifications_select_own" ON notifications;
CREATE POLICY "notifications_select_own" ON notifications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_insert_own" ON notifications;
CREATE POLICY "notifications_insert_own" ON notifications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_update_own" ON notifications;
CREATE POLICY "notifications_update_own" ON notifications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_delete_own" ON notifications;
CREATE POLICY "notifications_delete_own" ON notifications FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ───────────────────────────────────────────────
-- AUTO-CREATE PROFILE ON SIGN-UP
-- ───────────────────────────────────────────────
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ───────────────────────────────────────────────
-- SEED SAMPLE COURSES
-- ───────────────────────────────────────────────
INSERT INTO courses (title, description, category, difficulty_level, duration_hours, instructor_name, is_free, price, rating, enrolled_count)
VALUES
  ('Data Structures & Algorithms', 'Master DSA fundamentals for coding interviews at top tech companies.', 'Computer Science', 'intermediate', 40, 'Dr. Rajesh Kumar', false, 999, 4.8, 12450),
  ('System Design Fundamentals', 'Learn to design scalable systems like a senior engineer.', 'Software Engineering', 'advanced', 25, 'Priya Sharma', false, 1299, 4.9, 8320),
  ('Resume Building Masterclass', 'Build an ATS-friendly resume that gets noticed by top recruiters.', 'Career Development', 'beginner', 5, 'Ananya Gupta', true, 0, 4.7, 34200),
  ('Python for Data Science', 'Complete Python programming course for data science and ML.', 'Data Science', 'beginner', 60, 'Dr. Vikram Singh', false, 799, 4.6, 18900),
  ('Mock Interview Preparation', 'Practice with AI-powered mock interviews and get detailed feedback.', 'Interview Prep', 'intermediate', 15, 'Rahul Verma', true, 0, 4.8, 22100),
  ('Cloud Computing with AWS', 'Hands-on AWS training for cloud architect certification.', 'Cloud', 'intermediate', 35, 'Sneha Patel', false, 1099, 4.7, 9800)
ON CONFLICT DO NOTHING;
