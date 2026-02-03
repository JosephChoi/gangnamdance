# Dance Studio - 뉴욕 스타일 무용 교습소 웹사이트

강남역 인근의 모던하고 세련된 뉴욕 스타일 무용 교습소 웹사이트입니다.

## 🎭 프로젝트 소개

Next.js 15, React 19, TypeScript, Tailwind CSS를 활용하여 구축한 프리미엄 무용 교습소 웹사이트입니다. 발레, 현대무용, 힙합, 재즈 댄스 등 다양한 장르의 수업 정보를 제공하며, 뉴욕 스타일의 미니멀하고 세련된 디자인이 특징입니다.

## ✨ 주요 기능

- **홈페이지**: 풀스크린 히어로 섹션, 교습소 소개, 무용 장르 카드
- **수업 안내**: 장르별/레벨별 수업 정보, 주간 시간표
- **강사 소개**: 전문 강사진 프로필 및 경력 소개
- **갤러리**: 필터링 가능한 이미지 그리드, 라이트박스 뷰어
- **수업 예약**: 3단계 예약 폼 (수업 선택 → 날짜/시간 → 개인정보)
- **오시는 길 & 문의**: 지도, 연락처, 문의 폼

## 🛠 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **UI 라이브러리**: React 19
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **애니메이션**: Framer Motion
- **아이콘**: Lucide React
- **폰트**: Google Fonts (Playfair Display + Inter)
- **이미지**: Unsplash (무료 스톡 이미지)

## 🚀 시작하기

### 설치

\`\`\`bash
npm install
\`\`\`

### 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

\`\`\`bash
npm run build
\`\`\`

### 프로덕션 서버 실행

\`\`\`bash
npm start
\`\`\`

## 📁 프로젝트 구조

\`\`\`
dance-studio/
├── app/                    # Next.js App Router 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈페이지
│   ├── classes/           # 수업 안내 페이지
│   ├── instructors/       # 강사 소개 페이지
│   ├── gallery/           # 갤러리 페이지
│   ├── booking/           # 예약 페이지
│   └── contact/           # 문의 페이지
├── components/            # React 컴포넌트
│   ├── layout/           # Header, Footer
│   ├── home/             # 홈페이지 컴포넌트
│   ├── classes/          # 수업 관련 컴포넌트
│   ├── instructors/      # 강사 관련 컴포넌트
│   ├── gallery/          # 갤러리 컴포넌트
│   └── booking/          # 예약 폼 컴포넌트
├── lib/                   # 유틸리티 및 데이터
│   ├── data/             # 샘플 데이터
│   └── utils.ts          # 유틸리티 함수
└── public/               # 정적 파일
\`\`\`

## 🎨 디자인 컨셉

### 뉴욕 스타일 특징

- **색상**: 블랙 & 화이트 베이스 + 골드 액센트 (#d4af37)
- **타이포그래피**: 
  - Playfair Display (우아한 세리프, 헤드라인)
  - Inter (깔끔한 산세리프, 본문)
- **레이아웃**: 미니멀하고 공간감 있는 디자인, 큰 타이포그래피
- **이미지**: 흑백 또는 저채도 필터, 고해상도 전문 사진
- **애니메이션**: 부드러운 페이드 인/아웃, 스크롤 기반 효과

## 📱 반응형 디자인

- 모바일 우선 접근 (Mobile-first)
- 태블릿, 데스크톱 최적화
- 터치 제스처 지원
- 반응형 네비게이션 (햄버거 메뉴)

## 🔍 SEO 최적화

- 페이지별 메타데이터 설정
- Open Graph 태그
- 자동 생성 sitemap.xml
- robots.txt
- 시맨틱 HTML

## ♿️ 접근성

- ARIA 레이블
- 키보드 네비게이션 지원
- 적절한 색상 대비
- alt 텍스트

## 📦 주요 패키지

- next: ^15.1.6
- react: ^19.0.0
- typescript: ^5.x
- tailwindcss: ^4.x
- framer-motion: ^11.x
- lucide-react: ^0.x

## 🖼 이미지 소스

프로젝트에서 사용된 모든 이미지는 [Unsplash](https://unsplash.com)의 무료 스톡 이미지를 활용했습니다. 실제 프로덕션 환경에서는 교습소의 실제 사진으로 교체하시면 됩니다.

## 📝 라이선스

MIT License

## 👥 제작

2026 Dance Studio Website Project
