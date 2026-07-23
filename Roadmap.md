# 풀스택 개발자 포트폴리오 사이트 로드맵

## 프로젝트 개요

개인 브랜딩과 기술 스택을 효과적으로 보여주는 풀스택 개발자 포트폴리오 웹사이트 구축

---

## Phase 1 — 기획 및 설계 (1~2일)

### 1-1. 콘텐츠 기획
- [ ] 소개할 프로젝트 목록 선정 (최소 3~5개)
- [ ] 기술 스택 목록 정리 (Frontend / Backend / DevOps / DB)
- [ ] 경력 / 학력 / 자격증 정보 정리
- [ ] 연락처 및 소셜 링크 (GitHub, LinkedIn, 이메일) 확인

### 1-2. 디자인 방향 결정
- [ ] 레이아웃 스타일 결정 (Single-page / Multi-page)
- [ ] 색상 팔레트 및 폰트 선정
- [ ] 참고 포트폴리오 사이트 3~5개 수집
- [ ] 와이어프레임 스케치 (Figma 또는 손 스케치)

### 1-3. 기술 스택 선정 ✅ 확정
- [x] Frontend: HTML / CSS / JavaScript (바닐라)
- [x] 스타일링: Tailwind CSS (CDN)
- [ ] 배포 플랫폼 선택 (Vercel / Netlify / GitHub Pages)
- [ ] 추가 기능 여부 결정 (이메일 폼, 다크모드 등)

---

## Phase 2 — 프로젝트 셋업 (1일)

### 2-1. 개발 환경 구성
- [ ] 프레임워크 프로젝트 초기화 (`npx create-next-app` 등)
- [ ] ESLint / Prettier 설정
- [ ] Git 저장소 초기화 및 GitHub 연결
- [ ] 폴더 구조 설계

```
portfolio/
├── public/          # 이미지, 아이콘, 파비콘
├── src/
│   ├── components/  # 재사용 컴포넌트
│   ├── sections/    # 페이지 섹션 (Hero, About, Projects 등)
│   ├── data/        # 프로젝트·스킬 데이터 (JSON / TS)
│   ├── styles/      # 전역 스타일
│   └── pages/       # 라우팅 (Next.js) 또는 App.tsx
├── CLAUDE.md
└── Roadmap.md
```

### 2-2. 공통 설정
- [ ] 전역 CSS 변수 (색상, 폰트, 간격) 정의
- [ ] 반응형 브레이크포인트 설정
- [ ] SEO 메타태그 기본 구조 작성
- [ ] 파비콘 및 OG 이미지 준비

---

## Phase 3 — 섹션별 구현 (5~7일)

### 3-1. Hero 섹션
- [ ] 이름 / 직함 / 한 줄 소개 텍스트
- [ ] CTA 버튼 (프로젝트 보기 / 연락하기)
- [ ] 타이핑 애니메이션 또는 간단한 인트로 효과
- [ ] 배경 (그라디언트 / 파티클 / 일러스트)

### 3-2. About 섹션
- [ ] 프로필 사진
- [ ] 자기소개 (2~3문단)
- [ ] 현재 관심 분야 / 목표
- [ ] 이력서 다운로드 버튼 (PDF)

### 3-3. Skills 섹션
- [ ] 기술 스택 아이콘 그리드 또는 카테고리별 목록
- [ ] 숙련도 표시 (프로그레스 바 / 뱃지 / 별점)
- [ ] Frontend / Backend / Tools / DevOps 카테고리 구분

### 3-4. Projects 섹션
- [ ] 프로젝트 카드 컴포넌트 설계
  - 썸네일 이미지
  - 프로젝트명 및 설명
  - 사용 기술 태그
  - GitHub / 라이브 데모 링크
- [ ] 필터링 기능 (기술 스택별 또는 카테고리별)
- [ ] 모달 또는 상세 페이지 (선택)

### 3-5. Experience 섹션 (선택)
- [ ] 타임라인 UI로 경력 / 학력 표시
- [ ] 회사명, 직책, 기간, 주요 업무 목록

### 3-6. Contact 섹션
- [ ] 이메일 문의 폼 (이름, 이메일, 메시지)
- [ ] 이메일 전송 연동 (EmailJS / Nodemailer / Resend)
- [ ] 소셜 미디어 링크 아이콘 (GitHub, LinkedIn 등)
- [ ] 전송 성공/실패 피드백 UX

---

## Phase 4 — 품질 개선 (2~3일)

### 4-1. 애니메이션 및 인터랙션
- [ ] 스크롤 진입 애니메이션 (Framer Motion / AOS)
- [ ] 호버 효과 (카드, 버튼, 링크)
- [ ] 내비게이션 활성 섹션 하이라이트
- [ ] 부드러운 스크롤 이동

### 4-2. 다크 모드 (선택)
- [ ] 색상 테마 토글 구현
- [ ] `prefers-color-scheme` 미디어 쿼리 감지
- [ ] 사용자 설정 localStorage 저장

### 4-3. 반응형 디자인
- [ ] 모바일 (< 640px) 레이아웃 검증
- [ ] 태블릿 (640px ~ 1024px) 레이아웃 검증
- [ ] 데스크톱 (> 1024px) 레이아웃 검증
- [ ] 햄버거 메뉴 (모바일 내비게이션)

### 4-4. 성능 최적화
- [ ] 이미지 최적화 (WebP 변환, Next/Image 사용)
- [ ] 레이지 로딩 적용
- [ ] 폰트 최적화 (`font-display: swap`)
- [ ] Lighthouse 점수 90+ 목표

---

## Phase 5 — SEO 및 접근성 (1일)

- [ ] `<title>`, `<meta description>` 각 페이지별 설정
- [ ] Open Graph / Twitter Card 메타태그
- [ ] `robots.txt` 및 `sitemap.xml` 생성
- [ ] 시맨틱 HTML 태그 사용 (`<main>`, `<section>`, `<article>`)
- [ ] 이미지 `alt` 속성 전체 점검
- [ ] 키보드 네비게이션 지원
- [ ] 색상 대비 비율 WCAG AA 기준 충족

---

## Phase 6 — 배포 및 도메인 (1일)

- [ ] Vercel / Netlify 연동 및 자동 배포 설정
- [ ] 커스텀 도메인 연결 (선택)
- [ ] HTTPS 인증서 확인
- [ ] 환경 변수 프로덕션 설정 (이메일 API 키 등)
- [ ] Google Analytics / Vercel Analytics 연동 (선택)

---

## Phase 7 — 유지보수 계획

- [ ] 새 프로젝트 완료 시 Projects 섹션 업데이트
- [ ] 기술 스택 변화 반영
- [ ] 분기별 디자인 리뉴얼 검토
- [ ] 성능 지표 월간 확인

---

## 체크리스트 요약

| 단계 | 항목 | 예상 기간 |
|------|------|-----------|
| Phase 1 | 기획 및 설계 | 1~2일 |
| Phase 2 | 프로젝트 셋업 | 1일 |
| Phase 3 | 섹션별 구현 | 5~7일 |
| Phase 4 | 품질 개선 | 2~3일 |
| Phase 5 | SEO 및 접근성 | 1일 |
| Phase 6 | 배포 및 도메인 | 1일 |
| **합계** | | **11~15일** |

---

## 참고 도구 및 리소스

| 분류 | 도구 |
|------|------|
| 디자인 레퍼런스 | [Dribbble](https://dribbble.com), [Awwwards](https://www.awwwards.com) |
| 아이콘 | [React Icons](https://react-icons.github.io/react-icons), [Lucide](https://lucide.dev) |
| 이미지 최적화 | [Squoosh](https://squoosh.app), [TinyPNG](https://tinypng.com) |
| 폰트 | [Google Fonts](https://fonts.google.com) |
| 애니메이션 | [Framer Motion](https://www.framer.com/motion), [AOS](https://michalsnik.github.io/aos) |
| 이메일 전송 | [EmailJS](https://www.emailjs.com), [Resend](https://resend.com) |
| 성능 측정 | [Lighthouse](https://developers.google.com/web/tools/lighthouse), [PageSpeed Insights](https://pagespeed.web.dev) |
