import { defineConfig } from 'astro/config';

// format:'file' → /privacy.html 등 기존 정책 URL을 그대로 유지(스토어에 등록돼 있을 수 있음)
export default defineConfig({
  site: 'https://miping-legal.hotae0321.workers.dev', // og:image 절대주소용
  build: { format: 'file', inlineStylesheets: 'always' },
});
