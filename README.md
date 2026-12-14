# 미핑(MiPing) · 웹사이트 (랜딩 + 약관 · 개인정보처리방침)

미핑의 유일한 웹사이트. 홍보 랜딩과 개인정보처리방침·서비스 이용약관·아동 안전 정책을 함께 배포한다 (Astro, 정적).
예전 `miping-web`(Next.js) 랜딩은 2026-11-25 여기로 옮기고 폐기했다.

| 경로 | 내용 |
| --- | --- |
| `/` | 홍보 랜딩 |
| `/legal` | 정책 문서 목록 |
| `/privacy` | 개인정보처리방침 (`#account-deletion` = 회원 탈퇴·삭제) |
| `/terms` | 서비스 이용약관 |
| `/child-safety` | 아동 안전 정책 |
| `/updates` | 업데이트 소식 — 앱 저장소 `CHANGELOG.md`의 출시 버전을 사용자 말로 옮긴 것 (동기화 규칙: 앱 저장소 `CLAUDE.md` §8) |

`build.format: 'file'`로 `/privacy.html` 같은 파일을 만들고, Cloudflare가 `.html` 없는 주소로도 연다.
**경로와 `#account-deletion` 앵커는 바꾸지 않는다** — Play Console과 앱에 등록돼 있다.
링크가 걸린 곳과 방침 수정 순서는 앱 저장소 `docs/release/site-links.md`를 본다.

## 개발 · 배포 (Cloudflare Workers Static Assets)

```bash
npm install
npm run dev          # 로컬 미리보기
npm run build        # dist/ 생성
```

`main`에 push하면 GitHub Actions가 빌드·배포한다 (`.github/workflows/deploy.yml`).

배포 주소: https://miping-legal.hotae0321.workers.dev

## 문의

miping333@gmail.com
