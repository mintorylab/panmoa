# 판례모아 (Panrye-MOA) - Phase 1 MVP

일반인을 위한 AI 기반 법률 정보 플랫폼

## 프로젝트 개요

판례모아는 생활 속 법률 문제에 직면한 일반인이 신뢰성 높은 판례와 전문가 정보를 쉽고 빠르게 검색하고 활용할 수 있도록 돕는 법률 정보 플랫폼입니다.

### 핵심 가치
- **신뢰성 있는 정보**: 검증된 판례와 전문가 의견
- **AI 기반의 쉬운 이해**: 복잡한 법률 용어를 일반인 친화적으로 해석
- **사용자 친화적인 접근성**: 누구나 쉽게 사용할 수 있는 직관적 인터페이스

## Phase 1 MVP 완성 기능

### ✅ 완료된 기능들

1. **사용자 인증 시스템**
   - Supabase Auth 기반 이메일/비밀번호 로그인
   - Google, Kakao 소셜 로그인 지원
   - 일반인/변호사 Role 기반 권한 분리
   - 회원가입 시 사용자 유형 선택

2. **기본 검색 기능**
   - 키워드 기반 검색
   - 사건 유형별 필터링 (임대차분쟁, 교통사고, 직장괴롭힘 등)
   - 판결문 유무별 필터링
   - 관련도순/최신순/인기순 정렬

3. **사건 상세 페이지**
   - 기본 정보 (사건번호, 법원, 판결일 등)
   - AI 생성 요약 및 핵심 포인트
   - 전문가 의견 및 코멘트
   - 좋아요/북마크 기능
   - 댓글 시스템

4. **변호사 전용 사건 등록**
   - 판결문 파일 업로드 (PDF, DOC, DOCX)
   - AI 기반 초안 자동 생성 (시뮬레이션)
   - 상세 편집 기능
   - 태그 시스템

5. **데이터베이스 설계**
   - PostgreSQL 기반 완전한 스키마
   - Row Level Security (RLS) 정책 적용
   - 사용자, 사건, 후기, 댓글, 좋아요, 북마크 등 전체 모델

## 기술 스택

### 프론트엔드
- **Framework**: Next.js 15 (React 19)
- **Styling**: TailwindCSS
- **Language**: TypeScript
- **Authentication**: Supabase Auth

### 백엔드 & 데이터베이스
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Real-time**: Supabase Realtime

### 개발 도구
- **Package Manager**: npm
- **Version Control**: Git
- **Code Quality**: ESLint, TypeScript

## 프로젝트 구조

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # 인증 관련 페이지
│   │   ├── case/              # 사건 관련 페이지
│   │   ├── review/            # 후기 관련 페이지
│   │   ├── search/            # 검색 페이지
│   │   └── ...
│   └── components/            # 재사용 컴포넌트
│       ├── auth/              # 인증 컴포넌트
│       └── search/            # 검색 컴포넌트
├── lib/
│   └── supabase/             # Supabase 클라이언트 설정
└── supabase/
    └── migrations/           # 데이터베이스 마이그레이션
```

## 설치 및 실행

### 필요 조건
- Node.js 18 이상
- npm 또는 yarn
- Supabase 프로젝트

### 설치 단계

1. **프로젝트 클론**
```bash
git clone <repository-url>
cd panrye-moa
```

2. **의존성 설치**
```bash
cd frontend
npm install
```

3. **환경 변수 설정**
```bash
# frontend/.env.local 파일 생성
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
OPENAI_API_KEY=your_openai_api_key
```

4. **데이터베이스 설정**
- Supabase 프로젝트 생성
- `supabase/migrations/` 폴더의 SQL 파일들을 순서대로 실행

5. **개발 서버 실행**
```bash
npm run dev
```

## 데이터베이스 스키마

### 주요 테이블
- **users**: 사용자 정보 (일반인/변호사 구분)
- **cases**: 판례/사건 정보
- **reviews**: 사용자 후기
- **comments**: 댓글
- **likes**: 좋아요
- **bookmarks**: 북마크
- **verifications**: 전문가 인증 정보

### 보안
- Row Level Security (RLS) 적용
- 사용자별 데이터 접근 권한 제어
- 인증된 사용자만 작성/수정 가능

## 주요 기능 설명

### 1. 사용자 인증
- 이메일/비밀번호 및 소셜 로그인
- 회원가입 시 일반인/변호사 선택
- 변호사는 추후 자격증 업로드를 통한 인증 과정

### 2. 검색 시스템
- 일반 검색: 키워드 기반 필터링
- AI 검색: 자연어 질의 지원 (향후 구현)
- 다양한 필터 옵션 (사건 유형, 판결문 유무 등)

### 3. 콘텐츠 관리
- 후기: 일반 사용자 경험담
- 사건: 변호사가 등록하는 공식 판례
- AI 요약: 복잡한 법률 내용을 쉽게 이해

### 4. 상호작용
- 좋아요/북마크로 유용한 정보 저장
- 댓글을 통한 커뮤니티 소통
- 조회수 기반 인기 콘텐츠 추천

## 향후 개발 계획 (Phase 2)

### 추가 예정 기능
- AI 검색 실제 구현 (OpenAI API 연동)
- SNS 공유용 바이럴 페이지
- 커뮤니티 Q&A 기능
- 트렌드 페이지
- 변호사 프로필 페이지
- 고급 검색 필터

### Phase 3 (유료화)
- 변호사 유료 요금제
- API 제공
- 프리미엄 콘텐츠
- 고급 분석 기능

## 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 연락처

- 이메일: contact@casemoa.co.kr
- 프로젝트 링크: [https://github.com/your-username/panrye-moa](https://github.com/your-username/panrye-moa)

---

**판례모아** - 모든 사람이 법률 정보에 쉽게 접근할 수 있는 세상을 만들어갑니다. 🏛️⚖️

