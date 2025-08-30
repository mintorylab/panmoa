-- Row Level Security (RLS) 정책 설정
-- 사용자별 데이터 접근 권한 제어

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_lawyers ENABLE ROW LEVEL SECURITY;
ALTER TABLE original_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Public profiles are viewable by everyone" ON users
  FOR SELECT USING (true);

-- Verifications table policies
CREATE POLICY "Users can view their own verification" ON verifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own verification" ON verifications
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own verification" ON verifications
  FOR UPDATE USING (auth.uid() = user_id);

-- User providers policies
CREATE POLICY "Users can manage their own providers" ON user_providers
  FOR ALL USING (auth.uid() = user_id);

-- Cases table policies
CREATE POLICY "Public cases are viewable by everyone" ON cases
  FOR SELECT USING (
    status = 'PUBLISHED' AND privacy = 'PUBLIC'
  );

CREATE POLICY "Users can view their own cases" ON cases
  FOR SELECT USING (auth.uid() = author_id);

CREATE POLICY "Lawyers can insert cases" ON cases
  FOR INSERT WITH CHECK (
    auth.uid() = author_id AND
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND user_type IN ('LAWYER', 'ADMIN')
    )
  );

CREATE POLICY "Users can update their own cases" ON cases
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own cases" ON cases
  FOR DELETE USING (auth.uid() = author_id);

-- Reviews table policies
CREATE POLICY "Public reviews are viewable by everyone" ON reviews
  FOR SELECT USING (status = 'PUBLISHED');

CREATE POLICY "Users can view their own reviews" ON reviews
  FOR SELECT USING (auth.uid() = author_id);

CREATE POLICY "Authenticated users can insert reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own reviews" ON reviews
  FOR DELETE USING (auth.uid() = author_id);

-- Case lawyers policies
CREATE POLICY "Case lawyers are viewable by everyone" ON case_lawyers
  FOR SELECT USING (true);

CREATE POLICY "Case authors can manage case lawyers" ON case_lawyers
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM cases 
      WHERE id = case_id AND author_id = auth.uid()
    )
  );

CREATE POLICY "Lawyers can manage their own case associations" ON case_lawyers
  FOR ALL USING (auth.uid() = lawyer_id);

-- Original files policies
CREATE POLICY "Users can view files for their cases" ON original_files
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM cases 
      WHERE id = case_id AND author_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage files for their cases" ON original_files
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM cases 
      WHERE id = case_id AND author_id = auth.uid()
    )
  );

-- Review attachments policies
CREATE POLICY "Users can view attachments for public reviews" ON review_attachments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM reviews 
      WHERE id = review_id AND status = 'PUBLISHED'
    )
  );

CREATE POLICY "Users can manage their own review attachments" ON review_attachments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM reviews 
      WHERE id = review_id AND author_id = auth.uid()
    )
  );

-- Case attachments policies
CREATE POLICY "Users can view attachments for public cases" ON case_attachments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM cases 
      WHERE id = case_id AND status = 'PUBLISHED' AND privacy = 'PUBLIC'
    )
  );

CREATE POLICY "Users can manage their own case attachments" ON case_attachments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM cases 
      WHERE id = case_id AND author_id = auth.uid()
    )
  );

-- Likes policies
CREATE POLICY "Users can view all likes" ON likes
  FOR SELECT USING (true);

CREATE POLICY "Users can manage their own likes" ON likes
  FOR ALL USING (auth.uid() = user_id);

-- Bookmarks policies
CREATE POLICY "Users can view their own bookmarks" ON bookmarks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own bookmarks" ON bookmarks
  FOR ALL USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Users can view published comments" ON comments
  FOR SELECT USING (status = 'PUBLISHED');

CREATE POLICY "Users can view their own comments" ON comments
  FOR SELECT USING (auth.uid() = author_id);

CREATE POLICY "Authenticated users can insert comments" ON comments
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own comments" ON comments
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own comments" ON comments
  FOR DELETE USING (auth.uid() = author_id);

-- Tags table (public read, admin write)
CREATE POLICY "Everyone can view tags" ON tags
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage tags" ON tags
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND user_type = 'ADMIN'
    )
  );

