# 🚀 판례모아 빠른 설정 가이드

## 1️⃣ Supabase 프로젝트 생성 (5분)

### 웹 대시보드에서:
1. [supabase.com](https://supabase.com) → "Start your project"
2. GitHub 로그인 → "New project"
3. 프로젝트 설정:
   - **Name**: `panrye-moa`
   - **Password**: 강력한 비밀번호 (기록하세요!)
   - **Region**: `Northeast Asia (ap-northeast-1)`

## 2️⃣ 환경변수 설정 (2분)

### API 키 복사:
Supabase 대시보드 → Settings → API에서:
- Project URL
- anon public key  
- service_role secret key

### 환경변수 파일 수정:
`frontend/.env.local` 파일을 열고 실제 값으로 교체:

```env
NEXT_PUBLIC_SUPABASE_URL=실제_프로젝트_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=실제_anon_키
SUPABASE_SERVICE_ROLE_KEY=실제_service_role_키
```

## 3️⃣ 데이터베이스 설정 (5분)

### SQL Editor에서 순서대로 실행:
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_rls_policies.sql`  
3. `supabase/migrations/003_auth_triggers.sql`

### 스토리지 버킷 생성:
Storage → New bucket → Name: `case-files` → Public ✅

## 4️⃣ 실행 (1분)

```bash
cd frontend
npm run dev
```

→ http://localhost:3000 접속

---

**전체 설정 시간: 약 13분**

문제 발생시 `SUPABASE_SETUP_GUIDE.md` 참고하세요!

