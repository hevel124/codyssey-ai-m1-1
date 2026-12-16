# 나를 소개하는 웹페이지 (m1-1)

## 프로젝트 설명

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트.

- 섹션: Hero(인사말·CTA 버튼) · About(자기소개·프로필 이미지) · Skills(기술 스택) · Projects(GitHub API 카드) · Contact(문의 폼) · Footer(저작권·소셜 링크)
- 인터랙션: 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 시 네비게이션 배경 변경, 다크 모드(로컬스토리지 저장), 스크롤 애니메이션
- Projects: GitHub API로 저장소 목록을 불러와 로딩·성공·에러·빈 상태를 화면에 표시, 언어별 필터
- Contact: 필수값·이메일 형식 검증, 입력 칸 아래 에러 메시지, 제출 성공 메시지

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML | 시맨틱 태그(`header`·`nav`·`main`·`section`·`article`·`footer`), `label`의 for-id 연결, 이미지 `alt` |
| CSS | CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox(네비게이션·Skills·언어 필터·문의 폼), Grid(`auto-fit`·`minmax`, 프로젝트 카드), 모바일 퍼스트 미디어 쿼리(768px·1024px), hover·transition·box-shadow |
| JavaScript | `querySelector`·`querySelectorAll`, `classList`, `addEventListener`(click·submit·scroll·input), `preventDefault`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`·`filter`·`forEach`, `fetch`·`async/await`·`try/catch`, `localStorage`, Intersection Observer |
| 배포 | GitHub Pages (`main` 브랜치 루트) |
| 확인 브라우저 | Chrome 158 |

외부 라이브러리·아이콘·웹 폰트 사용 없음. 아이콘은 문자(☰ · 🌙 · ☀️ · ↑ · ★)로 표시.

## 배포 URL

- 사이트: https://hevel124.github.io/codyssey-ai-m1-1/
- 저장소: https://github.com/hevel124/codyssey-ai-m1-1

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

항목마다 "개념 → 이 프로젝트에서 쓴 방법" 순서.

### 1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준

- 개념: 시맨틱 태그는 `header`(머리말)·`nav`(메뉴)·`main`(본문)처럼 태그 이름이 "이 영역이 무엇인지"를 나타내는 HTML 태그.
- 쓰는 이유: 화면 낭독기(화면 내용을 소리로 읽어 주는 프로그램)와 검색 엔진이 태그 이름을 보고 메뉴와 본문 위치를 파악. 모든 영역을 `div`(이름 없는 상자)로 만들면 이 정보가 없음.
- 설계 기준:
  - 페이지 맨 위·본문·맨 아래는 `header`·`main`·`footer`, 메뉴는 `header` 안의 `nav`
  - 주제 하나(Hero·About·Skills·Projects·Contact)는 `section` 하나. `id`를 붙여 메뉴를 누르면 이동할 위치로 사용
  - 따로 떼어도 뜻이 통하는 묶음(Skills 분야별 묶음, 프로젝트 카드 1장)은 `article`
  - 의미 없는 묶음 상자(카드가 들어갈 자리 등)만 `div`

### 2. Flexbox와 Grid의 차이와 선택 기준

- Flexbox: 항목을 한 방향(가로 또는 세로)으로 늘어놓고, 남는 공간에 맞춰 항목 크기를 늘이거나 줄이고, 정렬하는 배치 방식. 항목이 넘쳐 다음 줄로 내려가도 줄마다 따로 배치되므로 윗줄과 아랫줄의 항목 폭이 다를 수 있음.
- Grid: 열(세로 칸)과 행(가로 줄)을 먼저 정하고 항목을 그 칸에 넣는 배치 방식. 줄이 바뀌어도 위아래 항목의 폭이 같음.
- 선택 기준: 한 줄로 늘어놓고 정렬하면 Flexbox, 여러 줄에 걸쳐 칸을 맞춰야 하면 Grid.
- 이 프로젝트:
  - Flexbox: 네비게이션(`justify-content: space-between`으로 로고는 왼쪽, 메뉴는 오른쪽), Skills, 언어 필터 버튼, 문의 폼
  - Grid: 프로젝트 카드 목록. `repeat(auto-fit, minmax(250px, 1fr))`: 칸 하나의 폭을 최소 250px로 두고, 화면 폭에 들어가는 만큼 칸 수를 자동으로 정함. `1fr`은 남는 폭을 칸끼리 똑같이 나눠 가진다는 뜻

### 3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름

- 개념: DOM은 브라우저가 HTML을 읽어, 태그 하나하나를 JavaScript가 다룰 수 있는 객체로 만들어 둔 것. JavaScript가 이 객체의 글자·클래스를 바꾸면 화면도 바뀜. 이벤트는 클릭·입력처럼 브라우저에서 일어난 일.
- 흐름: 바꿀 요소 찾기 → 이벤트가 일어나면 실행할 함수 등록 → 함수가 요소를 변경.
  1. 찾기: `document.querySelector('.hamburger')`는 CSS 선택자(CSS에서 요소를 고르는 표현)에 맞는 첫 번째 요소를 반환. 여러 개를 찾을 때는 `querySelectorAll`.
  2. 등록: `hamburger.addEventListener('click', 함수)`는 "이 요소에서 click이 일어나면 이 함수를 실행"을 등록. HTML 태그에 `onclick`을 적지 않고 JS 파일에서 연결해 HTML과 JS를 분리.
  3. 변경: 함수가 `classList`·`textContent`·`innerHTML`로 요소를 변경. 예: 햄버거 버튼 click → `navMenu.classList.toggle('active')` → CSS가 메뉴를 표시.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)가 필요한 이유와 사용법

#### 화살표 함수

- 무엇: `function` 키워드 대신 `=>` 기호로 함수를 짧게 쓰는 문법. `this`가 가리키는 대상 등 일부 동작이 일반 함수와 달라서, 모든 함수를 화살표 함수로 바꿀 수는 없음.

```js
const add = function (a, b) { return a + b; };   // 일반 함수
const addArrow = (a, b) => a + b;                  // 화살표 함수 (같은 동작)
```

- 이 프로젝트: 클릭 등 이벤트가 일어날 때 실행할 함수를 짧게 쓸 때 사용. 예: `hamburger.addEventListener('click', () => { … })`

#### 구조분해 할당

- 무엇: 객체(여러 값을 이름과 함께 묶은 것)나 배열에서 필요한 값을 꺼내, 변수 여러 개에 한 줄로 담는 문법.

```js
// 구조분해 없이: 한 줄에 하나씩 꺼냄
const status = projectState.status;
const repos = projectState.repos;
const language = projectState.language;

// 구조분해: 같은 일을 한 줄로
const { status, repos, language } = projectState;
```

- 이 프로젝트: 프로젝트 목록을 그리는 `renderProjects()`에서 상태 값 3개를 꺼낼 때 사용.

#### map

- 무엇: 배열의 항목을 하나씩 함수에 넣고, 함수가 돌려준 값을 순서대로 모아 새 배열을 만드는 메서드. 원래 배열은 바뀌지 않음.

```js
[1, 2, 3].map((n) => n * 10);   // 1→10, 2→20, 3→30 이므로 결과는 [10, 20, 30]
```

- 이 프로젝트: `createCard`는 저장소 하나를 받아 카드 한 장의 HTML을 돌려주는 함수. `visibleRepos.map(createCard)`는 저장소 목록을 카드 HTML 목록으로 바꿈.

#### filter

- 무엇: 배열의 항목을 하나씩 함수에 넣고, 함수가 참(true)을 돌려준 항목만 모아 새 배열을 만드는 메서드. 원래 배열은 바뀌지 않음.

```js
[1, 2, 3, 4].filter((n) => n % 2 === 0);   // 짝수만 참이므로 결과는 [2, 4]
```

- 이 프로젝트: 언어 버튼에서 고른 언어와 같은 저장소만 남김. `repos.filter((repo) => getLanguage(repo) === language)`

#### 필요한 이유

- `for` 반복문으로 쓰면 빈 배열 만들기, 항목 하나씩 꺼내기, 조건 검사 후 넣기를 모두 직접 써야 함. `map`·`filter`는 "무엇으로 바꿀지", "무엇을 남길지"만 쓰면 되어 코드가 짧고 읽기 쉬움.
- 원래 배열을 바꾸지 않으므로, GitHub에서 받은 전체 목록(`projectState.repos`)을 그대로 둔 채 언어 버튼을 누를 때마다 다시 골라 그릴 수 있음.

### 5. fetch와 async/await로 비동기 데이터를 가져오고 상태를 UI로 표현한 방법

- 비동기: 오래 걸리는 작업의 결과를 기다리는 동안 다른 코드를 먼저 실행하고, 결과가 오면 이어서 처리하는 방식. 네트워크 요청은 언제 끝날지 모르므로 화면이 멈추지 않게 이 방식을 씀.
- `fetch`: 네트워크로 요청을 보내고, 응답을 Promise(나중에 성공 또는 실패로 결과가 정해지는 객체)로 돌려주는 함수.
- `async`/`await`: `async`를 붙인 함수 안에서는 `await`를 쓸 수 있음. `await fetch(…)`처럼 쓰면 응답이 올 때까지 그 함수만 기다렸다가 다음 줄을 실행하고, 그동안 스크롤·클릭 같은 페이지의 다른 동작은 그대로 됨. `async` 함수는 결과를 항상 Promise로 돌려줌.
- 이 프로젝트(`loadProjects`): GitHub API로 저장소 목록을 요청하고, 결과에 따라 `projectState.status`를 바꾼 뒤 `render()`로 화면을 그림.

| 상태 | 언제 | 화면 |
|---|---|---|
| `loading` | 요청 직전 | 스피너와 "로딩 중..." |
| `success` | 받은 배열에 저장소가 있음 | 프로젝트 카드 목록 |
| `empty` | 받은 배열이 비어 있음 | "표시할 프로젝트가 없습니다" |
| `error` | 네트워크 오류, 또는 `response.ok`가 거짓(요청 횟수 초과 403 등) | "프로젝트를 불러올 수 없습니다"와 "다시 시도" 버튼 |

- `fetch`는 서버가 거절한 응답(403 등)도 실패로 보지 않으므로, `response.ok`(응답이 성공인지 나타내는 값)가 거짓이면 `throw`로 직접 에러를 일으킴. 에러가 나면 `try` 블록의 나머지는 건너뛰고 `catch` 블록이 실행되어 `error` 상태로 바꿈.

### 6. 하나의 기능에서 이벤트 → 상태 변경 → DOM 업데이트의 연결

- 개념: 이벤트 처리 함수는 "지금 화면이 어떠해야 하는지"를 담은 값(상태)만 바꾸고, 화면 변경은 그 값을 읽는 그리기 함수가 맡음. 상태만 보면 지금 화면을 알 수 있음.
- 다크 모드 기준:
  1. 이벤트: 테마 버튼 click.
  2. 상태 변경: `theme`을 `light` ↔ `dark`로 바꾸고 `localStorage`(브라우저에 값을 저장해 페이지를 닫아도 남게 하는 저장소)에 저장.
  3. DOM 업데이트: `renderTheme()`이 `theme`을 읽어 `<html>`에 `data-theme="dark"`를 붙이거나 떼고 버튼 글자를 변경 → CSS 변수 값이 바뀌어 전체 색상 변경.
- 페이지를 다시 열면 저장된 `theme`을 읽어 같은 `renderTheme()`으로 그리므로 새로고침 후에도 유지.
