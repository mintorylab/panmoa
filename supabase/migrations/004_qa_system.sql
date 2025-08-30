-- Q&A 시스템을 위한 테이블 생성

-- 질문 카테고리 enum
CREATE TYPE question_category AS ENUM (
  'RENTAL',      -- 임대차분쟁
  'TRAFFIC',     -- 교통사고
  'LABOR',       -- 노동분쟁
  'FAMILY',      -- 가족관계
  'CIVIL',       -- 민사일반
  'CRIMINAL',    -- 형사사건
  'ADMINISTRATIVE', -- 행정소송
  'CONTRACT',    -- 계약분쟁
  'CONSUMER',    -- 소비자분쟁
  'OTHER'        -- 기타
);

-- 질문 상태 enum
CREATE TYPE question_status AS ENUM (
  'OPEN',        -- 답변 대기
  'ANSWERED',    -- 답변 완료
  'CLOSED',      -- 종료
  'RESOLVED'     -- 해결됨
);

-- 질문 테이블
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category question_category NOT NULL DEFAULT 'OTHER',
  status question_status NOT NULL DEFAULT 'OPEN',
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  tags TEXT[] DEFAULT '{}',
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  answer_count INTEGER DEFAULT 0,
  is_anonymous BOOLEAN DEFAULT FALSE,
  is_urgent BOOLEAN DEFAULT FALSE,
  reward_points INTEGER DEFAULT 0, -- 현상금 포인트
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 답변 테이블
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  like_count INTEGER DEFAULT 0,
  is_accepted BOOLEAN DEFAULT FALSE, -- 채택된 답변
  is_anonymous BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Q&A 좋아요 테이블
CREATE TABLE qa_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  answer_id UUID REFERENCES answers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, question_id),
  UNIQUE(user_id, answer_id),
  CHECK ((question_id IS NOT NULL AND answer_id IS NULL) OR (question_id IS NULL AND answer_id IS NOT NULL))
);

-- Q&A 댓글 테이블
CREATE TABLE qa_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  answer_id UUID REFERENCES answers(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES qa_comments(id) ON DELETE CASCADE, -- 대댓글
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK ((question_id IS NOT NULL AND answer_id IS NULL) OR (question_id IS NULL AND answer_id IS NOT NULL))
);

-- 인덱스 생성
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_questions_status ON questions(status);
CREATE INDEX idx_questions_author ON questions(author_id);
CREATE INDEX idx_questions_created ON questions(created_at DESC);
CREATE INDEX idx_questions_view_count ON questions(view_count DESC);
CREATE INDEX idx_questions_like_count ON questions(like_count DESC);

CREATE INDEX idx_answers_question ON answers(question_id);
CREATE INDEX idx_answers_author ON answers(author_id);
CREATE INDEX idx_answers_created ON answers(created_at);
CREATE INDEX idx_answers_accepted ON answers(is_accepted);

CREATE INDEX idx_qa_likes_user ON qa_likes(user_id);
CREATE INDEX idx_qa_likes_question ON qa_likes(question_id);
CREATE INDEX idx_qa_likes_answer ON qa_likes(answer_id);

CREATE INDEX idx_qa_comments_question ON qa_comments(question_id);
CREATE INDEX idx_qa_comments_answer ON qa_comments(answer_id);
CREATE INDEX idx_qa_comments_parent ON qa_comments(parent_id);

-- RLS 정책 활성화
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE qa_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE qa_comments ENABLE ROW LEVEL SECURITY;

-- Questions RLS 정책
CREATE POLICY "Questions are viewable by everyone" ON questions
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own questions" ON questions
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own questions" ON questions
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own questions" ON questions
  FOR DELETE USING (auth.uid() = author_id);

-- Answers RLS 정책
CREATE POLICY "Answers are viewable by everyone" ON answers
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert answers" ON answers
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own answers" ON answers
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own answers" ON answers
  FOR DELETE USING (auth.uid() = author_id);

-- Question authors can accept answers
CREATE POLICY "Question authors can accept answers" ON answers
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM questions 
      WHERE questions.id = answers.question_id 
      AND questions.author_id = auth.uid()
    )
  );

-- QA Likes RLS 정책
CREATE POLICY "QA likes are viewable by everyone" ON qa_likes
  FOR SELECT USING (true);

CREATE POLICY "Users can manage their own qa likes" ON qa_likes
  FOR ALL USING (auth.uid() = user_id);

-- QA Comments RLS 정책
CREATE POLICY "QA comments are viewable by everyone" ON qa_comments
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert qa comments" ON qa_comments
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own qa comments" ON qa_comments
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own qa comments" ON qa_comments
  FOR DELETE USING (auth.uid() = author_id);

-- 트리거 함수들
CREATE OR REPLACE FUNCTION update_question_answer_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE questions 
    SET answer_count = answer_count + 1,
        status = CASE WHEN status = 'OPEN' THEN 'ANSWERED' ELSE status END,
        updated_at = NOW()
    WHERE id = NEW.question_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE questions 
    SET answer_count = answer_count - 1,
        updated_at = NOW()
    WHERE id = OLD.question_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_qa_like_counts()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.question_id IS NOT NULL THEN
      UPDATE questions SET like_count = like_count + 1 WHERE id = NEW.question_id;
    ELSIF NEW.answer_id IS NOT NULL THEN
      UPDATE answers SET like_count = like_count + 1 WHERE id = NEW.answer_id;
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.question_id IS NOT NULL THEN
      UPDATE questions SET like_count = like_count - 1 WHERE id = OLD.question_id;
    ELSIF OLD.answer_id IS NOT NULL THEN
      UPDATE answers SET like_count = like_count - 1 WHERE id = OLD.answer_id;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- 트리거 생성
CREATE TRIGGER trigger_update_question_answer_count
  AFTER INSERT OR DELETE ON answers
  FOR EACH ROW EXECUTE FUNCTION update_question_answer_count();

CREATE TRIGGER trigger_update_qa_like_counts
  AFTER INSERT OR DELETE ON qa_likes
  FOR EACH ROW EXECUTE FUNCTION update_qa_like_counts();

-- 조회수 증가 함수
CREATE OR REPLACE FUNCTION increment_question_view_count(question_uuid UUID)
RETURNS void AS $$
BEGIN
  UPDATE questions 
  SET view_count = view_count + 1 
  WHERE id = question_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

