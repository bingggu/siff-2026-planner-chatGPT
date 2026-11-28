# SIFF 2026 Planner

태블릿/모바일에 맞춘 개인용 SIFF 2026 관람 도우미입니다. 서버 없이 GitHub Pages에서 실행할 수 있습니다.

## 포함 기능
- SIFF 공식 프로그램 페이지와 IFFDAY 영화 카탈로그 연결
- 2026 SIFF 전체 상영 일정 페이지 연결
- 개인 관람 시간표 입력/삭제
- 브라우저 localStorage 저장
- 동일 날짜·시간·프로그램·상영관 중복 등록 방지

## 데이터 정확성 안내
공개 카탈로그에는 영화 161편, 프로그램 34개, 상영 일정 190개로 표시됩니다. 이 프로젝트는 외부 원본 페이지를 연결하는 뷰어이며, 161편/34개/190건을 자체 JSON 데이터베이스로 전부 복제하거나 영화-프로그램-회차 관계를 모두 검증한 버전은 아닙니다. CGV 잔여 좌석 수 역시 실제 회차별 데이터 연동이 확인되지 않아 제공하지 않습니다.

데이터 출처:
- https://siff.kr/program/
- https://siff.kr/screening/timetable/
- https://iff.day/ko/seoul-independent/52/films
- https://iff.day/ko/seoul-independent/52/schedule?view=all

## GitHub Pages 배포
1. 저장소 루트에 `index.html`, `styles.css`, `app.js`, `README.md`를 업로드합니다.
2. GitHub 저장소 Settings → Pages로 이동합니다.
3. Build and deployment에서 Deploy from a branch 선택
4. Branch `main`, Folder `/ (root)` 선택 후 Save
5. 배포가 끝나면 `https://<GitHub아이디>.github.io/<저장소이름>/`으로 접속합니다.

## 주의
- 외부 사이트가 iframe 삽입을 차단하면 각 섹션의 외부 링크를 눌러 새 탭에서 확인하세요.
- 내 시간표는 현재 사용 중인 브라우저의 localStorage에 저장됩니다. 브라우저 데이터 삭제 시 사라질 수 있습니다.
- 본 프로젝트는 비공식 개인용 도구입니다.
