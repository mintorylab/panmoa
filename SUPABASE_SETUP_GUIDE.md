# Supabase 프로젝트 설정 가이드

## 1. Supabase 프로젝트 생성

### 1-1. Supabase 계정 생성 및 프로젝트 생성
1. [Supabase](https://supabase.com)에 접속
2. "Start your project" 클릭
3. GitHub 계정으로 로그인
4. "New project" 클릭
5. 프로젝트 정보 입력:
   - **Name**: `panrye-moa`
   - **Database Password**: 강력한 비밀번호 설정 (기록해두세요!)
   - **Region**: `Northeast Asia (ap-northeast-1)` 선택 (한국과 가장 가까움)
6. "Create new project" 클릭

### 1-2. 프로젝트 정보 확인
프로젝트 생성 완료 후:
1. 왼쪽 사이드바에서 "Settings" → "API" 클릭
2. 다음 정보들을 복사해두세요:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role secret key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 2. 환경변수 설정

### 2-1. 환경변수 파일 수정
`frontend/.env.local` 파일을 열고 다음과 같이 수정하세요:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your_service_role_key_here

# OpenAI API (선택사항)
OPENAI_API_KEY=sk-your-openai-api-key-here
```

⚠️ **중요**: 실제 키 값들로 교체하세요!

## 3. 데이터베이스 설정

### 3-1. SQL 스키마 적용
1. Supabase 대시보드에서 "SQL Editor" 클릭
2. "New Query" 클릭
3. 다음 순서로 SQL 파일들을 실행:

#### 첫 번째: 기본 스키마
`supabase/migrations/001_initial_schema.sql` 파일의 내용을 복사하여 실행

#### 두 번째: RLS 정책
`supabase/migrations/002_rls_policies.sql` 파일의 내용을 복사하여 실행

#### 세 번째: 트리거 및 함수
`supabase/migrations/003_auth_triggers.sql` 파일의 내용을 복사하여 실행

### 3-2. 스토리지 버킷 생성
1. 왼쪽 사이드바에서 "Storage" 클릭
2. "New bucket" 클릭
3. 버킷 설정:
   - **Name**: `case-files`
   - **Public bucket**: ✅ 체크 (공개 파일 접근용)
4. "Create bucket" 클릭

### 3-3. 스토리지 정책 설정
Storage → case-files → "New policy" 클릭하여 다음 정책들 추가:

```sql
-- 인증된 사용자만 업로드 가능
CREATE POLICY "Authenticated users can upload files" ON storage.objects
FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 모든 사용자가 파일 조회 가능
CREATE POLICY "Anyone can view files" ON storage.objects
FOR SELECT USING (bucket_id = 'case-files');

-- 파일 소유자만 삭제 가능
CREATE POLICY "Users can delete own files" ON storage.objects
FOR DELETE USING (auth.uid()::text = (storage.foldername(name))[1]);
```

## 4. 인증 설정

### 4-1. 이메일 인증 설정
1. "Authentication" → "Settings" 클릭
2. "Email" 탭에서:
   - **Enable email confirmations**: ✅ 체크
   - **Secure email change**: ✅ 체크

### 4-2. 소셜 로그인 설정 (선택사항)

#### Google OAuth 설정
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. "APIs & Services" → "Credentials" 클릭
4. "Create Credentials" → "OAuth 2.0 Client IDs" 선택
5. Application type: "Web application"
6. Authorized redirect URIs에 추가:
   ```
   https://your-project-id.supabase.co/auth/v1/callback
   ```
7. Client ID와 Client Secret을 복사
8. Supabase에서 "Authentication" → "Settings" → "Auth Providers"
9. Google 활성화하고 Client ID, Secret 입력

#### Kakao OAuth 설정
1. [Kakao Developers](https://developers.kakao.com/) 접속
2. 애플리케이션 추가
3. "제품 설정" → "카카오 로그인" 활성화
4. Redirect URI 설정:
   ```
   https://your-project-id.supabase.co/auth/v1/callback
   ```
5. REST API 키 복사
6. Supabase에서 Kakao 설정에 입력

## 5. 개발 서버 실행

### 5-1. 의존성 설치 및 실행
```bash
cd frontend
npm install
npm run dev
```

### 5-2. 접속 확인
브라우저에서 `http://localhost:3000` 접속하여 정상 작동 확인

## 6. 테스트

### 6-1. 회원가입 테스트
1. 회원가입 페이지에서 테스트 계정 생성
2. 이메일 인증 확인
3. 로그인 테스트

### 6-2. 기능 테스트
1. 검색 기능 테스트
2. 게시글 작성 테스트 (변호사 계정)
3. 댓글, 좋아요 기능 테스트

## 트러블슈팅

### 자주 발생하는 문제들

1. **인증 에러**
   - 환경변수 값 재확인
   - Supabase URL과 키가 정확한지 확인

2. **데이터베이스 에러**
   - RLS 정책이 제대로 적용되었는지 확인
   - SQL 마이그레이션이 순서대로 실행되었는지 확인

3. **파일 업로드 에러**
   - 스토리지 버킷이 생성되었는지 확인
   - 스토리지 정책이 올바르게 설정되었는지 확인

4. **소셜 로그인 에러**
   - OAuth 설정의 Redirect URI가 정확한지 확인
   - Client ID/Secret이 올바른지 확인

## 다음 단계

설정이 완료되면:
1. 실제 데이터로 테스트
2. 프로덕션 배포 준비
3. Phase 2 기능 개발 시작

---

문제가 발생하면 Supabase 대시보드의 "Logs" 섹션에서 에러 로그를 확인하세요.

