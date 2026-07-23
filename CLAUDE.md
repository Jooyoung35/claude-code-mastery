# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명 / 함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

Claude Code 학습 및 실습 워크스페이스. 현재 진행 중인 주요 작업은 `Roadmap.md`에 따라 풀스택 개발자 포트폴리오 사이트 구축.

- **기술 스택**: HTML / CSS / JavaScript (바닐라) + Tailwind CSS CDN
- **빌드 도구 없음**: 별도 컴파일·번들링 없이 브라우저에서 직접 실행

## 로컬 서버 실행

```powershell
# 워크스페이스 루트 또는 portfolio/ 폴더에서 실행
python -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속. Python이 없으면 VS Code Live Server 익스텐션 사용.

## 포트폴리오 파일 구조

빌드 결과 예상 구조 (Roadmap.md Phase 2 기준):

```
portfolio/
├── index.html        # 싱글 페이지 — 모든 섹션 포함
├── assets/
│   ├── images/       # 프로필 사진, 프로젝트 썸네일
│   └── resume.pdf    # 이력서 PDF
└── js/
    └── main.js       # 타이핑 애니메이션, 스크롤 이벤트, 햄버거 메뉴
```

`index.html` 하나에 모든 섹션(Hero → About → Skills → Projects → Experience → Contact)을 순서대로 배치하는 싱글 페이지 구조.

## Tailwind CSS 사용 방법

프레임워크 없이 CDN으로 사용:

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: { extend: { /* 커스텀 색상·폰트 */ } }
  }
</script>
```

프로덕션 배포 전에는 Tailwind CLI로 빌드해서 CDN 제거 권장 (현재는 학습 목적이므로 CDN 유지).

## Git 규칙

커밋 메시지 형식: `타입: 한국어 설명`

```
feat: 히어로 섹션 타이핑 애니메이션 추가
fix: 모바일 햄버거 메뉴 토글 오류 수정
style: 프로젝트 카드 호버 효과 개선
docs: Roadmap.md Phase 3 체크리스트 업데이트
```
