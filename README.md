# 나를 소개하는 웹페이지 (m1-1)

## 프로젝트 설명

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트.

- 섹션: Hero(인사말·CTA 버튼) · About(자기소개·프로필 이미지) · Skills(기술 스택) · Projects(GitHub API 카드) · Contact(문의 폼) · Footer(저작권·소셜 링크)
- 인터랙션: 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 시 네비게이션 배경 변경, 다크 모드(로컬스토리지 저장), 스크롤 애니메이션
- Projects: GitHub API로 저장소 목록을 불러와 로딩·성공·에러·빈 상태를 화면에 표시, 언어별 필터
- Contact: 필수값·이메일 형식 검증, 입력 칸 아래 에러 메시지, 제출 성공 메시지

## 배포 URL

- 사이트: https://hevel124.github.io/codyssey-ai-m1-1/
- 저장소: https://github.com/hevel124/codyssey-ai-m1-1

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML | 시맨틱 태그(`header`·`nav`·`main`·`section`·`article`·`footer`), `label`의 for-id 연결, 이미지 `alt` |
| CSS | CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox(네비게이션), Grid(`auto-fit`·`minmax`, 프로젝트 카드), 모바일 퍼스트 미디어 쿼리(768px·1024px), hover·transition·box-shadow |
| JavaScript | `querySelector`·`querySelectorAll`, `classList`, `addEventListener`(click·submit·scroll·input), `preventDefault`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`·`filter`·`forEach`, `fetch`·`async/await`·`try/catch`, `localStorage`, Intersection Observer |
| 배포 | GitHub Pages (`main` 브랜치 루트) |
| 확인 브라우저 | Chrome 158 |

외부 라이브러리·아이콘·웹 폰트 사용 없음. 아이콘은 문자(☰ · 🌙 · ☀️ · ↑ · ★)로 표시.

## 폴더 구조

```text
.
├── index.html          메인 페이지
├── css/style.css       스타일시트
├── js/main.js          JavaScript (defer로 연결)
├── images/profile.png  프로필 이미지
└── screenshots/        README용 스크린샷
```

## 실행 방법

```bash
$ git clone https://github.com/hevel124/codyssey-ai-m1-1.git
$ cd codyssey-ai-m1-1
```

VS Code에서 폴더를 열고 Live Server 확장의 **Go Live**로 실행. 배포 사이트는 위 URL에서 바로 확인 가능.

개발 환경: VS Code + Live Server. 파일을 저장하면 브라우저가 자동으로 새로 고쳐지는 실시간 개발 환경(아래는 1번 그룹 뼈대 단계의 화면).

![Live Server 실행 화면](screenshots/01-live-server.png)

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 스크롤 탑 버튼이 나타나는 스크롤 거리 | 300px 이상 | `js/main.js` `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경색이 바뀌는 스크롤 거리 | 60px 이상 | `js/main.js` `NAV_SCROLL_THRESHOLD` |
| Intersection Observer 임계값(threshold) | 0.2 (섹션이 20% 이상 보이면 나타남) | `js/main.js` `OBSERVER_THRESHOLD` |

## 상태 → 렌더링 흐름

"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름 4가지. 이벤트 처리 함수는 상태만 바꾸고, 화면은 그리는 함수가 상태를 보고 갱신.

| 흐름 | 사용자 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 테마 버튼 click | `theme` (`light`·`dark`, 로컬스토리지 저장) | `renderTheme()`: `<html data-theme>`와 버튼 글자 변경 → 전체 색상 변경 |
| GitHub API | 페이지 열기 · 다시 시도 click | `projectState.status` (`loading`·`success`·`empty`·`error`) | `render()`: 스피너 / 카드 목록 / 빈 상태 문구 / 에러 문구와 재시도 버튼 |
| 폼 검증 | input · submit | `formErrors` (칸별 에러 문구) | `renderFormErrors()`: 입력 칸 아래 에러 메시지 표시/숨김 |
| 프로젝트 필터 | 언어 버튼 click | `projectState.language` | `render()`: 선택 언어의 프로젝트만 표시 |

## 스크린샷

배포 URL에서 Chrome으로 촬영.

### 데스크톱 (1280px)

![데스크톱 화면](screenshots/desktop.png)

### 모바일 (375px)

![모바일 화면](screenshots/mobile.png)

### 다크 모드 (1280px)

![다크 모드 화면](screenshots/dark.png)

## 과제 목표 정리

### 1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준

- 이유: 시맨틱 태그는 화면 모양이 아니라 "이 영역이 무엇인지"를 표시. 화면 낭독기는 `nav`로 메뉴 위치를 알리고, 검색 엔진은 `main`·`section`으로 본문 구조를 파악. `div`만 쓰면 이 정보가 사라짐.
- 설계 기준: 페이지 공통 영역은 `header`(로고·메뉴, 안에 `nav`) · `main`(본문) · `footer`(저작권·링크). 본문은 주제 하나당 `section` 하나(Hero·About·Skills·Projects·Contact)에 `id`를 붙여 앵커 이동 대상으로 사용. 따로 떼어도 뜻이 통하는 묶음(Skills 분야별 묶음, 프로젝트 카드 1장)은 `article`. 의미 없는 묶음 상자(카드가 들어갈 자리)만 `div`.

### 2. Flexbox와 Grid의 차이와 선택 기준

- Flexbox: 한 방향(가로 또는 세로)으로 요소를 늘어놓는 배치. 네비게이션처럼 한 줄 안에서 "로고는 왼쪽, 메뉴는 오른쪽"을 정할 때 사용(`justify-content: space-between`).
- Grid: 가로와 세로 칸을 함께 정하는 배치. 프로젝트 카드처럼 여러 줄·여러 칸을 같은 폭으로 맞출 때 사용. `repeat(auto-fit, minmax(250px, 1fr))`로 화면 폭에 따라 1~4칸으로 자동 변경.
- 선택 기준: 한 줄 정렬이면 Flexbox, 줄과 칸을 함께 맞추면 Grid.

### 3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

1. `document.querySelector('.hamburger')`로 CSS 선택자에 맞는 요소를 찾아 변수에 저장(여러 개는 `querySelectorAll`).
2. `요소.addEventListener('click', 함수)`로 "이 요소에서 click이 일어나면 이 함수를 실행"을 등록. HTML의 `onclick` 속성 대신 사용해 HTML과 JS를 분리.
3. 이벤트가 일어나면 함수가 `classList`·`textContent`·`innerHTML`로 화면을 변경. 예: 햄버거 click → `navMenu.classList.toggle('active')` → CSS가 메뉴를 표시.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)가 필요한 이유와 사용법

- 화살표 함수: 이벤트 처리 함수처럼 짧은 함수를 `() => { … }`로 간결하게 작성. 예: `hamburger.addEventListener('click', () => { … })`.
- 구조분해 할당: 객체·배열에서 필요한 값만 이름을 붙여 한 번에 꺼냄. 예: `const { status, repos, language } = projectState`, GitHub 저장소 객체에서 `({ name, html_url: url, description })`.
- `map`: 배열의 각 항목을 다른 값으로 바꾼 새 배열을 만듦. GitHub 저장소 배열 → 카드 HTML 문자열 배열(`repos.map(createCard)`).
- `filter`: 조건에 맞는 항목만 남긴 새 배열을 만듦. 선택한 언어의 저장소만 표시(`repos.filter((repo) => … === language)`).
- 필요한 이유: 반복문과 임시 변수 없이 "무엇으로 바꿀지·무엇을 남길지"만 쓰므로 코드가 짧고 원본 배열을 바꾸지 않음.

### 5. fetch와 async/await로 비동기 데이터를 가져오고 상태를 UI로 표현한 방법

- `async` 함수 안에서 `await fetch(API_URL)`로 응답을 기다리고, `await response.json()`으로 저장소 배열을 받음. 기다리는 동안에도 화면은 멈추지 않음.
- 요청 전 상태를 `loading`으로 바꿔 스피너와 "로딩 중..." 표시.
- 응답 성공 시 배열이 있으면 `success`(카드 목록), 비어 있으면 `empty`("표시할 프로젝트가 없습니다").
- `response.ok`가 아니면(레이트 리밋 403 포함) 에러를 던지고, `try/catch`의 `catch`에서 `error`로 변경 → "프로젝트를 불러올 수 없습니다"와 "다시 시도" 버튼 표시. 네트워크 오류도 같은 `catch`에서 처리.

### 6. 하나의 기능에서 이벤트 → 상태 변경 → DOM 업데이트의 연결

다크 모드 기준:
1. 이벤트: 테마 버튼 click.
2. 상태 변경: `theme`을 `light` ↔ `dark`로 바꾸고 `localStorage`에 저장.
3. DOM 업데이트: `renderTheme()`이 `theme`을 읽어 `<html>`에 `data-theme="dark"`를 붙이거나 떼고 버튼 글자 변경 → CSS 변수가 바뀌어 전체 색상 변경.

페이지를 다시 열면 저장된 `theme`을 읽어 같은 `renderTheme()`으로 그리므로 새로고침 후에도 유지. React에서는 `useState`가 2번, 다시 그리기가 3번을 맡음.
