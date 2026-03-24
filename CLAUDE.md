# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

개발자 포트폴리오/이력서 웹사이트를 구축하는 프로젝트입니다.
- **기술 스택**: HTML5, CSS3, JavaScript (Vanilla), TailwindCSS
- **배포**: GitHub Pages / Netlify 예정
- **목표**: 반응형 웹 기반 전문 이력서 사이트 개발

---

## 프로젝트 구조

```
my-profile-site_r1/
├── index.html              # 메인 이력서 페이지
├── css/
│   └── style.css           # 커스텀 CSS 스타일
├── js/
│   └── main.js             # JavaScript 기능 (상호작용)
├── assets/
│   ├── images/             # 이미지 파일 (프로필 사진 등)
│   └── icons/              # 아이콘 자료
├── README.md               # 프로젝트 설명 문서
├── RoadMap.md              # 개발 로드맵
└── CLAUDE.md               # 개발 가이드 (이 파일)
```

---

## 개발 커맨드

### 개발 서버 실행
```bash
# 간단한 로컬 서버 실행 (Python 사용)
python3 -m http.server 8000

# 또는 Node.js 사용 시
npx serve
```

방문 주소: `http://localhost:8000`

### 코드 검증
```bash
# HTML 검증 (W3C 표준)
# 브라우저 개발자 도구 콘솔에서 검증

# CSS 린팅 (선택사항 - 나중에 설정)
# npm install -D stylelint
# npx stylelint css/

# JavaScript 린팅 (선택사항 - 나중에 설정)
# npm install -D eslint
# npx eslint js/
```

### 빌드 및 배포

#### GitHub Pages 배포
```bash
# 1. 원격 저장소 연결
git remote add origin https://github.com/YOUR-USERNAME/my-profile-site_r1.git

# 2. main 브랜치로 전환
git branch -M main

# 3. 변경사항 푸시
git push -u origin main

# 4. GitHub 저장소 Settings → Pages → main 브랜치 선택
```

배포 주소: `https://YOUR-USERNAME.github.io/my-profile-site_r1`

#### Netlify 배포
```bash
# netlify-cli 설치
npm install -g netlify-cli

# 배포
netlify deploy --prod
```

---

## 핵심 아키텍처

### HTML 구조
- **Single Page Application (SPA)** 방식
- 섹션별 앵커 링크로 네비게이션
- 시맨틱 HTML5 태그 사용 (header, nav, main, section, footer)

### CSS 아키텍처
- **TailwindCSS**: 유틸리티 기반 스타일링
- **style.css**: 커스텀 컴포넌트와 애니메이션
- **반응형 설계**: Mobile-First 접근법
  - 모바일 (< 640px)
  - 태블릿 (640px ~ 1024px)
  - 데스크톱 (> 1024px)

### JavaScript 기능
- **바닐라 JS**: 라이브러리 없이 순수 JavaScript 사용
- **주요 기능**:
  - 스무스 스크롤 네비게이션
  - 다크 모드 토글
  - 섹션 활성화 하이라이팅
  - 폼 검증 및 제출
  - 모바일 메뉴 토글

---

## 개발 워크플로우

### 1. 변경사항 작업
```bash
# 현재 상태 확인
git status

# 변경사항 스테이징
git add .

# 커밋 (한국어 메시지)
git commit -m "feat: 섹션 추가 및 스타일 개선"
```

### 2. 커밋 메시지 컨벤션

```
<type>: <description>

<body (optional)>
<footer (optional)>
```

**Type 종류**:
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `style`: 스타일 개선 (레이아웃, 색상 등)
- `refactor`: 코드 리팩토링
- `docs`: 문서 작성/수정
- `chore`: 빌드, 의존성 등 유지보수

**예시**:
```
feat: 다크 모드 기능 추가

- 로컬스토리지에 사용자 테마 설정 저장
- 시스템 다크 모드 감지 자동 적용

Closes #1
```

### 3. 테스트 및 배포 전 체크

```bash
# 1. 로컬에서 수동 테스트
python3 -m http.server 8000

# 2. 브라우저 개발자 도구로 확인
#    - 콘솔 에러 없음
#    - 반응형 레이아웃 확인
#    - 링크 및 기능 동작 확인

# 3. Lighthouse 성능 점수 확인 (개발자 도구 → Lighthouse)
#    목표: 성능 90점 이상

# 4. 크로스 브라우저 테스트
#    Chrome, Firefox, Safari, Edge에서 확인
```

---

## 주요 파일 설명

### index.html
- 전체 페이지 구조 정의
- TailwindCSS CDN 로드
- 모든 섹션 마크업

### css/style.css
- TailwindCSS 커스텀 컴포넌트
- 그라디언트, 애니메이션 등 고급 스타일
- 다크 모드 변수 설정

### js/main.js
- DOM 요소 선택 및 이벤트 리스너 등록
- 스무스 스크롤 구현
- 메뉴 활성화 상태 관리
- 다크 모드 토글 로직
- 폼 검증 및 제출

---

## 성능 최적화 가이드라인

- **이미지**: WebP 형식 사용, 프로필 사진은 300x300px 권장
- **CSS**: TailwindCSS의 퓨징(purging) 활성화하여 불필요한 스타일 제거
- **JavaScript**: 이벤트 위임(Event Delegation) 사용으로 리스너 최소화
- **번들 크기**: 라이브러리 최소화, CDN 활용

---

## 접근성 (A11y) 체크리스트

- [ ] 적절한 시맨틱 HTML 태그 사용
- [ ] 모든 이미지에 alt 텍스트 작성
- [ ] 충분한 색상 대비 (WCAG AA 기준)
- [ ] 키보드 네비게이션 지원
- [ ] aria-label, aria-describedby 등 ARIA 속성 사용

---

## 유용한 리소스

- **TailwindCSS 문서**: https://tailwindcss.com/docs
- **MDN Web Docs**: https://developer.mozilla.org
- **Can I Use**: https://caniuse.com (브라우저 호환성)
- **Lighthouse**: 성능 측정 도구
- **아이콘**: Heroicons (https://heroicons.com)

---

## 참고사항

- `.gitignore` 파일: 필요시 추가 (node_modules, .env 등)
- 프로덕션 배포 전에는 반드시 로컬 테스트 완료
- 이력서 내용은 `README.md`와 별도로 관리
- RoadMap.md를 참고하여 개발 단계별 진행

---

**마지막 수정**: 2026-03-23
