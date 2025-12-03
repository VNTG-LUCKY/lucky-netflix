# Netflix 스타일 현재 상영 영화 웹페이지

TMDB API를 사용하여 현재 상영 중인 영화를 Netflix 스타일로 보여주는 웹페이지입니다.

## 기능

- 현재 상영 중인 영화 목록 표시
- 영화 포스터 이미지
- 영화 제목
- 인기도(popularity) 표시
- Netflix 스타일의 어두운 테마 디자인
- 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)

## 파일 구조

- `index.html` - 메인 HTML 파일
- `style.css` - 스타일시트
- `script.js` - JavaScript 로직 및 API 연동

## 사용 방법

1. `index.html` 파일을 브라우저에서 열기
2. 또는 로컬 서버를 사용하여 실행:
   ```bash
   # Python 3 사용 시
   python -m http.server 8000
   
   # Node.js 사용 시
   npx http-server
   ```
3. 브라우저에서 `http://localhost:8000` 접속

## API 정보

- API: The Movie Database (TMDB)
- 엔드포인트: `/movie/now_playing`
- API Key: 포함됨

## GitHub 업로드 문제 해결

만약 `git push`가 실패한다면 다음을 확인하세요:

### 1. Git 사용자 정보 설정
```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

### 2. Personal Access Token 생성 및 사용

GitHub는 비밀번호 인증을 지원하지 않으므로 Personal Access Token이 필요합니다:

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" 클릭
3. 필요한 권한 선택 (최소한 `repo` 권한)
4. 토큰 생성 후 복사
5. 푸시 시 비밀번호 대신 토큰 사용:
   ```bash
   git push -u origin main
   # Username: VNTG-LUCKY
   # Password: [생성한 토큰 붙여넣기]
   ```

### 3. 또는 SSH 키 사용

SSH 키를 설정하면 토큰 없이도 푸시할 수 있습니다:
```bash
git remote set-url origin git@github.com:VNTG-LUCKY/lucky-netflix.git
```

### 4. 수동으로 파일 업로드

Git 명령어가 작동하지 않는다면:
1. GitHub 웹사이트에서 리포지토리로 이동
2. "Add file" → "Upload files" 클릭
3. 파일들을 드래그 앤 드롭하여 업로드

