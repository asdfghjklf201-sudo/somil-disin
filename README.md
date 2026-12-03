# Somil Design — 개인 디자인 & 엔지니어링 포트폴리오

따뜻한 크림·에디토리얼 톤으로 제작한 정적 웹 포트폴리오 저장소입니다.  
대표 프로젝트인 **솜일기(Somil Diary)**의 실기기 화면 워크스루, 아키텍처, 문제 해결 기록, 인터랙티브 디자인 시스템을 함께 담았습니다.

## 구성 파일

- `index.html`: 메인 포트폴리오 (이승원 · Seungwon Lee 소개 · 보유 역량과 기술 · 프로젝트 챕터 목록 · 연락처)
- `projects/somil-diary.html`: Chapter 01–02 솜일기(Somil Diary) 케이스 스터디 및 종이 디자인 시스템 전용 페이지
- `styles.css`: 4px 그리드, 크림 종이 시맨틱 토큰, 5감정 스케일, 반응형 레이아웃
- `script.js`: 7단계 Galaxy Note20 실기기 워크스루, 확대 보기(Lightbox), 솜이 표정 전환, 컬러 토큰 복사
- `swarm-intro.js` & `vendor/cursor-swarm-build/`: `cursor-swarm-build` (MIT License, Hadbi Mohamed) 기반 솜일기 웜 팔레트 페이지 리빌드 인트로 애니메이션
- `assets/hero-scene.jpg`: 크림 종이 일기장과 목화솜 정물 히어로 배경 이미지
- `assets/screenshots/`: Galaxy Note20 실기기에서 촬영한 개인정보 제거 스크린샷 10장
- `assets/docs/somil-diary-portfolio.pdf`: 솜일기 16장 발표용 PDF
- `assets/fonts/`: Plus Jakarta Sans, IBM Plex Mono 로컬 글꼴 및 OFL 라이선스

## GitHub Pages 배포 방법

GitHub 저장소 이름은 공백이 하이픈(`-`)으로 자동 변환됩니다 (`somil-disin` 또는 영문 철자 `somil-design`).

1. GitHub에서 새 **Public** 저장소 `somil-disin` 생성 (README/gitignore 추가 체크 해제)
2. 이 폴더에서 아래 명령 실행:
   ```bash
   git remote add origin https://github.com/asdfghjklf201-sudo/somil-disin.git
   git push -u origin main
   ```
3. GitHub 저장소 **Settings → Pages → Build and deployment**에서:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)` → **Save**
4. 약 1~2분 뒤 `https://asdfghjklf201-sudo.github.io/somil-disin/`에서 열립니다.
