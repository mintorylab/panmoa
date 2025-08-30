-- 판례모아 데이터베이스 초기 스키마
-- 기존 Prisma 스키마를 Supabase SQL로 변환

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE user_type AS ENUM ('GENERAL', 'LAWYER', 'LAWFIRM', 'ADMIN');
CREATE TYPE verification_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED');
CREATE TYPE litigation_type AS ENUM ('SELF', 'LAWYER', 'PRE_LITIGATION');
CREATE TYPE case_type AS ENUM (
  'RENTAL', 'TRAFFIC', 'WORKPLACE', 'CONSUMER', 'NOISE', 
  'EMPLOYMENT', 'DIVORCE', 'MEDICAL', 'CONTRACT', 'CONSTRUCTION', 'OTHER'
);
CREATE TYPE case_category AS ENUM ('CIVIL', 'CRIMINAL', 'ADMINISTRATIVE', 'FAMILY', 'LABOR');
CREATE TYPE content_status AS ENUM ('DRAFT', 'PUBLISHED', 'HIDDEN', 'DELETED');
CREATE TYPE privacy_type AS ENUM ('PUBLIC', 'PRIVATE', 'DRAFT');
CREATE TYPE lawyer_role AS ENUM ('MAIN', 'COLLABORATION');

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password TEXT,
  first_name TEXT,
  last_name TEXT,
  name TEXT NOT NULL,
  user_type user_type DEFAULT 'GENERAL',
  
  -- Profile info
  bio TEXT,
  avatar TEXT,
  phone TEXT,
  location TEXT,
  
  -- Lawyer specific info
  law_office TEXT,
  page_id TEXT UNIQUE,
  experience INTEGER,
  specialties TEXT[],
  
  -- Meta info
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Verifications table
CREATE TABLE verifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  
  -- Lawyer verification
  lawyer_number TEXT,
  law_office TEXT,
  certificate TEXT,
  
  -- Law firm verification
  business_number TEXT,
  firm_name TEXT,
  representative TEXT,
  representative_phone TEXT,
  business_certificate TEXT,
  
  -- Approval status
  status verification_status DEFAULT 'PENDING',
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User providers (social login)
CREATE TABLE user_providers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  UNIQUE(provider, provider_id)
);

-- Cases table
CREATE TABLE cases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_number TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  
  -- Basic info
  court TEXT NOT NULL,
  judgment_date TIMESTAMPTZ NOT NULL,
  case_type case_type NOT NULL,
  category case_category NOT NULL,
  result TEXT NOT NULL,
  
  -- AI generated content
  overview TEXT,
  quote TEXT,
  points TEXT,
  issues TEXT,
  content TEXT,
  
  -- Lawyer commentary
  commentary TEXT,
  
  -- Party info
  plaintiff TEXT,
  defendant TEXT,
  
  -- Author
  author_id UUID REFERENCES users(id) NOT NULL,
  
  -- Stats
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  
  -- Status
  status content_status DEFAULT 'PUBLISHED',
  privacy privacy_type DEFAULT 'PUBLIC',
  tags TEXT[],
  
  -- Meta
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  summary TEXT,
  
  -- Classification
  litigation_type litigation_type NOT NULL,
  case_type case_type NOT NULL,
  has_judgment BOOLEAN DEFAULT false,
  
  -- Related case info
  case_id UUID REFERENCES cases(id),
  case_number TEXT,
  court TEXT,
  judgment_date TIMESTAMPTZ,
  
  -- Author
  author_id UUID REFERENCES users(id) NOT NULL,
  
  -- Stats
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  
  -- Status
  status content_status DEFAULT 'PUBLISHED',
  tags TEXT[],
  
  -- Meta
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Case lawyers (N:M relationship)
CREATE TABLE case_lawyers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
  lawyer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role lawyer_role DEFAULT 'COLLABORATION',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(case_id, lawyer_id)
);

-- Original files (for AI analysis)
CREATE TABLE original_files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_id UUID UNIQUE REFERENCES cases(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  ai_analyzed BOOLEAN DEFAULT false,
  ai_analyzed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tags table
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  color TEXT,
  category TEXT,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Review attachments
CREATE TABLE review_attachments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Case attachments
CREATE TABLE case_attachments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Likes (polymorphic)
CREATE TABLE likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
  case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, review_id),
  UNIQUE(user_id, case_id),
  CHECK ((review_id IS NOT NULL AND case_id IS NULL) OR (review_id IS NULL AND case_id IS NOT NULL))
);

-- Bookmarks (polymorphic)
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
  case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, review_id),
  UNIQUE(user_id, case_id),
  CHECK ((review_id IS NOT NULL AND case_id IS NULL) OR (review_id IS NULL AND case_id IS NOT NULL))
);

-- Comments (polymorphic with replies)
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
  case_id UUID REFERENCES cases(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id),
  status content_status DEFAULT 'PUBLISHED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK ((review_id IS NOT NULL AND case_id IS NULL) OR (review_id IS NULL AND case_id IS NOT NULL))
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_user_type ON users(user_type);
CREATE INDEX idx_users_page_id ON users(page_id);
CREATE INDEX idx_cases_case_number ON cases(case_number);
CREATE INDEX idx_cases_case_type ON cases(case_type);
CREATE INDEX idx_cases_category ON cases(category);
CREATE INDEX idx_cases_author_id ON cases(author_id);
CREATE INDEX idx_cases_created_at ON cases(created_at DESC);
CREATE INDEX idx_reviews_case_type ON reviews(case_type);
CREATE INDEX idx_reviews_author_id ON reviews(author_id);
CREATE INDEX idx_reviews_created_at ON reviews(created_at DESC);
CREATE INDEX idx_likes_user_id ON likes(user_id);
CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX idx_comments_review_id ON comments(review_id);
CREATE INDEX idx_comments_case_id ON comments(case_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cases_updated_at BEFORE UPDATE ON cases FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tags_updated_at BEFORE UPDATE ON tags FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

