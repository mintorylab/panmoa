# 판례모아 배포 가이드

## Vercel 배포 단계별 가이드

### 1. 사전 준비
- GitHub 계정 및 리포지토리 준비
- Vercel 계정 생성 (https://vercel.com)
- Supabase 프로젝트 설정 완료
- OpenAI API 키 준비 (선택사항)

### 2. GitHub 리포지토리 설정
```bash
# 프로젝트를 GitHub에 푸시
git init
git add .
git commit -m "Initial commit - Phase 2 완료"
git branch -M main
git remote add origin https://github.com/your-username/panrye-moa.git
git push -u origin main
```

### 3. Vercel 프로젝트 생성
1. Vercel 대시보드에서 "New Project" 클릭
2. GitHub 리포지토리 연결
3. Framework Preset: **Next.js** 선택
4. Root Directory: **frontend** 설정
5. Build Command: `npm run build`
6. Output Directory: `.next`
7. Install Command: `npm install`

### 4. 환경변수 설정
Vercel 프로젝트 설정에서 다음 환경변수 추가:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=sk-your-openai-key (선택사항)
```

### 5. Supabase 데이터베이스 마이그레이션
```bash
# Supabase CLI 설치 (필요시)
npm install -g supabase

# 프로젝트 연결
supabase link --project-ref your-project-ref

# 마이그레이션 실행
supabase db push
```

또는 Supabase 대시보드에서 직접 SQL 실행:
- `supabase/migrations/001_initial_schema.sql`
- `supabase/migrations/002_rls_policies.sql`
- `supabase/migrations/003_auth_triggers.sql`
- `supabase/migrations/004_qa_system.sql`

### 6. 도메인 연결 (선택사항)
1. Vercel 프로젝트 설정 → Domains
2. 커스텀 도메인 추가
3. DNS 설정 (A 레코드 또는 CNAME)
4. SSL 인증서 자동 설정 확인

### 7. 배포 확인 사항
- [ ] 홈페이지 로딩 확인
- [ ] 사용자 인증 (로그인/회원가입) 테스트
- [ ] 검색 기능 테스트
- [ ] AI 검색 기능 테스트 (OpenAI API 키 설정시)
- [ ] 사건 상세 페이지 확인
- [ ] 바이럴 페이지 공유 테스트
- [ ] Q&A 기능 테스트
- [ ] 트렌드 페이지 확인
- [ ] 변호사 전용 기능 테스트

### 8. 성능 최적화
```javascript
// next.config.ts 최적화 설정
const nextConfig = {
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
  experimental: {
    optimizeCss: true,
  },
  compress: true,
  poweredByHeader: false,
}
```

### 9. 모니터링 설정
- Vercel Analytics 활성화
- Supabase 모니터링 확인
- 에러 로깅 설정

### 10. 런칭 후 체크리스트
- [ ] 실제 사용자 테스트
- [ ] 모바일 반응형 확인
- [ ] SEO 메타태그 확인
- [ ] 소셜미디어 공유 테스트
- [ ] 성능 점수 확인 (Lighthouse)
- [ ] 보안 설정 확인

## 배포 후 관리

### 자동 배포 설정
- `main` 브랜치 푸시시 자동 배포
- Preview 배포로 테스트 후 프로덕션 배포

### 데이터베이스 관리
- Supabase 대시보드에서 데이터 모니터링
- 정기적인 백업 설정
- RLS 정책 점검

### 비용 관리
- Vercel: 개인 프로젝트 무료 (상업적 사용시 Pro 플랜)
- Supabase: 무료 티어 500MB DB, 50MB 파일 저장소
- OpenAI: 사용량 기반 과금

## 트러블슈팅

### 빌드 오류
```bash
# 로컬에서 빌드 테스트
cd frontend
npm run build
```

### 환경변수 오류
- Vercel 대시보드에서 환경변수 재확인
- 배포 후 재빌드 필요

### Supabase 연결 오류
- URL과 키 정확성 확인
- RLS 정책 확인
- CORS 설정 확인

## 연락처
- 개발자: [이메일]
- 프로젝트: https://github.com/your-username/panrye-moa
- 라이브 사이트: https://panrye-moa.vercel.app

