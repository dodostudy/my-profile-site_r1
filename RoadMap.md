# 개발자 웹 이력서 개발 로드맵

## 📋 프로젝트 개요
HTML, CSS, JavaScript, TailwindCSS를 활용하여 반응형 웹 기반 개발자 이력서를 구축합니다.

---

## 🎯 Phase 1: 프로젝트 설정 (초기 구성)

### 1-1. 프로젝트 구조 설계
- [ ] 디렉토리 구조 생성
  - `index.html` - 메인 이력서 페이지
  - `css/style.css` - 커스텀 스타일
  - `js/main.js` - 상호작용 기능
  - `assets/` - 이미지, 아이콘 등 리소스
  - `images/profile.jpg` - 프로필 사진

### 1-2. 기본 HTML 구조 생성
- [ ] HTML 보일러플레이트 작성
- [ ] TailwindCSS CDN 또는 npm 설정
- [ ] 기본 메타 태그 (viewport, charset 등) 설정

---

## 🎯 Phase 2: HTML 마크업 구성

### 2-1. 헤더/네비게이션 섹션
- [ ] 프로필 정보 (이름, 직급, 소개)
- [ ] 네비게이션 메뉴 (섹션 링크)
- [ ] 소셜 미디어 링크 (GitHub, LinkedIn 등)

### 2-2. 주요 섹션 구조
- [ ] **About/소개 섹션** - 자기소개, 핵심 역량
- [ ] **Experience/경력 섹션** - 업무 경력, 담당 프로젝트
- [ ] **Skills/기술 섹션** - 기술 스택 (Frontend, Backend, Tools)
- [ ] **Projects/프로젝트 섹션** - 주요 프로젝트, 설명 및 링크
- [ ] **Education/학력 섹션** - 학위, 교육 정보
- [ ] **Contact/연락처 섹션** - 이메일, 전화, 문의 폼

### 2-3. Footer
- [ ] 저작권 정보
- [ ] 추가 링크

---

## 🎯 Phase 3: 스타일링 (TailwindCSS)

### 3-1. 레이아웃 디자인
- [ ] 반응형 그리드 시스템 (모바일, 태블릿, 데스크톱)
- [ ] 색상 팔레트 정의 (주색, 보조색, 텍스트)
- [ ] 타이포그래피 설정

### 3-2. 컴포넌트 스타일링
- [ ] 버튼 스타일링
- [ ] 카드 컴포넌트 (프로젝트, 경력 항목)
- [ ] 배지/태그 (기술 스택 표시)
- [ ] 폼 요소 스타일

### 3-3. 반응형 디자인
- [ ] 모바일 우선 접근
- [ ] 미디어 쿼리 최적화
- [ ] 네비게이션 메뉴 반응형화

### 3-4. 시각적 개선
- [ ] 애니메이션 효과 (호버 이펙트, 페이드 인)
- [ ] 색상 구배 적용
- [ ] 아이콘 통합 (Heroicons, FontAwesome 등)

---

## 🎯 Phase 4: 상호작용 기능 (JavaScript)

### 4-1. 네비게이션 기능
- [ ] 스무스 스크롤 (섹션 이동)
- [ ] 활성 섹션 하이라이팅
- [ ] 모바일 메뉴 토글

### 4-2. 동적 기능
- [ ] 다크 모드 토글
- [ ] 필터링 (기술별, 프로젝트 카테고리)
- [ ] PDF 다운로드 (이력서 다운로드)

### 4-3. 폼 처리
- [ ] 연락처 폼 검증
- [ ] 이메일 제출 기능 (FormSubmit, EmailJS 등)

### 4-4. 성능 최적화
- [ ] 이미지 최적화
- [ ] 지연 로딩 (Lazy Loading)
- [ ] 번들 크기 최소화

---

## 🎯 Phase 5: 콘텐츠 작성

### 5-1. 이력서 내용 작성
```
개인정보
- 이름: 김지환
- 직급: Frontend Developer
- 이메일: example@email.com
- GitHub: github.com/example
- LinkedIn: linkedin.com/in/example

자기소개
웹 표준과 사용자 경험을 중시하는 프론트엔드 개발자입니다.
3년의 경험으로 반응형 웹, 성능 최적화 등 다양한 프로젝트를 담당했습니다.

경력
- 00 회사 (2023 - 현재): 프론트엔드 개발자
  - React 기반 포탈 사이트 개발
  - 성능 최적화로 로딩 시간 50% 단축

- 00 회사 (2021 - 2023): 주니어 개발자
  - 웹 사이트 유지보수 및 기능 추가
  - 반응형 디자인 구현

기술 스택
Frontend: HTML5, CSS3, JavaScript, React, Vue.js
Styling: TailwindCSS, CSS-in-JS
Tools: Git, Webpack, ESLint, VS Code
Database: MySQL, MongoDB

프로젝트
1. 이커머스 플랫폼 (2023)
   - React + TailwindCSS로 상품 관리 시스템 개발
   - 링크: github.com/example/ecommerce

2. 포트폴리오 웹사이트 (2022)
   - HTML, CSS, JavaScript로 반응형 포트폴리오 구축
   - 링크: example.com/portfolio

학력
- 대학교 컴퓨터공학과 졸업 (2021)
```

### 5-2. 이미지 및 아이콘
- [ ] 프로필 사진 준비
- [ ] 기술 아이콘 (React, Vue, Node.js 등)
- [ ] 소셜 아이콘

---

## 🎯 Phase 6: 배포 및 최적화

### 6-1. 최적화
- [ ] SEO 최적화 (메타 태그, OG 태그)
- [ ] Lighthouse 성능 점수 확인
- [ ] 크로스 브라우저 호환성 테스트

### 6-2. 배포
- [ ] GitHub Pages 설정
- [ ] 또는 Netlify/Vercel 배포
- [ ] 도메인 연결 (선택사항)

### 6-3. 유지보수
- [ ] 이력서 내용 정기 업데이트
- [ ] 버그 수정
- [ ] 새로운 프로젝트 추가

---

## 📁 파일 구조

```
my-profile-site_r1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   └── profile.jpg
│   └── icons/
├── README.md
└── RoadMap.md
```

---

## 🛠️ 기술 스택 상세

| 항목 | 기술 |
|------|------|
| **마크업** | HTML5 |
| **스타일링** | CSS3, TailwindCSS |
| **인터랙션** | Vanilla JavaScript |
| **아이콘** | Heroicons 또는 FontAwesome |
| **배포** | GitHub Pages / Netlify |

---

## 📅 예상 일정

| Phase | 예상 기간 |
|-------|---------|
| Phase 1 (설정) | 1일 |
| Phase 2 (HTML) | 2-3일 |
| Phase 3 (스타일) | 3-4일 |
| Phase 4 (기능) | 2-3일 |
| Phase 5 (콘텐츠) | 1-2일 |
| Phase 6 (배포) | 1일 |
| **총 예상 기간** | **10-14일** |

---

## ✅ 완료 체크리스트

- [ ] 프로젝트 초기 설정 완료
- [ ] 모든 섹션 HTML 작성 완료
- [ ] TailwindCSS 스타일링 완료
- [ ] 반응형 디자인 테스트 완료
- [ ] JavaScript 기능 구현 완료
- [ ] 이력서 내용 입력 완료
- [ ] SEO 최적화 완료
- [ ] 배포 완료
- [ ] 최종 테스트 완료

---

## 📝 추가 참고사항

- **색상 팔레트 추천**: 전문성을 나타내는 파란색/검은색 기반 (변경 가능)
- **폰트**: Google Fonts에서 Roboto, Inter, Poppins 등 선택
- **이미지 최적화**: WebP 형식 사용 권장
- **접근성**: WCAG 2.1 기준 준수
- **성능 목표**: Lighthouse 점수 90점 이상

---

**로드맵 최종 수정일**: 2026-03-23
