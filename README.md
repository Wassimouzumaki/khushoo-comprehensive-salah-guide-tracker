# Religious Text Study App

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Wassimouzumaki/khushoo-comprehensive-salah-guide-tracker)

A modern, mobile-first web app for reading, studying, and engaging with sacred texts. Features AI-powered reflections, reading plans, quizzes, highlights, bookmarks, and progress tracking. Built with a focus on spiritual growth, cross-device sync, and smooth UX.

## ✨ Key Features

- **Rich Text Reader**: Browse books, chapters, and verses with customizable fonts, themes, and RTL support
- **Progress Tracking**: Reading streaks, weekly summaries, milestones, and chapter read history
- **Personalization**: Highlights, bookmarks, notes with local/offline fallback and cloud sync
- **AI Companion**: Chat coach, verse explanations, personalized reflections (with usage limits)
- **Search & Discovery**: Keyword search + AI semantic search for relevant passages
- **Reading Plans**: Guided plans with daily readings, reflections, and quizzes
- **Quizzes**: Interactive quizzes to reinforce learning
- **Daily Verse**: Verse of the day with sharing and AI prompts
- **Multi-language**: Dynamic language support with text config
- **Mobile-Optimized**: Responsive design with bottom navigation and swipe gestures
- **Auth & Storage**: Email/password, anonymous login, file uploads via Convex
- **PWA Ready**: Offline-capable with service worker support

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React
- **Backend**: Convex (realtime database, auth, search, actions)
- **Routing**: React Router
- **State**: TanStack Query, Zustand, Immer
- **Deployment**: Cloudflare Workers/Pages, Wrangler
- **AI**: OpenRouter integration (Gemini model)
- **Other**: Hono (API), Framer Motion (animations), Sonner (toasts), Embla Carousel

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   git clone <your-repo>
   cd khushoo-salah-guide-9c5csudyzztgolfidvhjt
   bun install
   ```

2. **Environment Setup**
   - Create a Convex project: `npx convex dev`
   - Copy `.env.example` to `.env` and add:
     ```
     VITE_CONVEX_URL=your-convex-url
     ANDROMO_AI_API_KEY=your-openrouter-key  # Optional for AI features
     ANDROMO_SMTP_URL=your-smtp-url          # Optional for email auth
     ANDROMO_SMTP_API_KEY=your-smtp-key
     ```
   - Seed content: `bun run scripts/import-content.ts` or `bun run dev` (auto-seeds sample Bible + plans)

3. **Run Development Server**
   ```bash
   bun run dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`). Convex dev server runs in parallel.

## 💻 Development

- **Hot Reload**: Frontend auto-reloads. Convex: `npx convex dev` (watch mode)
- **Type Generation**: `bun run cf-typegen` (Cloudflare Workers types)
- **Linting**: `bun run lint`
- **Content Import**: Edit `scripts/import-content.ts` for custom texts (JSON format)
- **AI Features**: Set `ANDROMO_AI_API_KEY` from [OpenRouter](https://openrouter.ai)
- **Testing**: Add E2E with Playwright/Cypress as needed
- **Custom Texts**: Update `convex/seed/importContent.ts` for new books/chapters/verses

Watch for:
```
✅ Convex ready
✅ Bible content seeded (Genesis sample)
✅ Reading plans seeded
```

## ☁️ Deployment

Deploy to Cloudflare Pages/Workers in one command:

```bash
bun run deploy
```

This:
1. Runs `convex deploy` (backend)
2. Builds frontend (`vite build`)
3. Deploys via Wrangler

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Wassimouzumaki/khushoo-comprehensive-salah-guide-tracker)

**Post-Deploy**:
- Set Convex production URL in Cloudflare env vars
- Configure custom domain in Wrangler/Pages dashboard
- Add AI/Email env vars in Convex dashboard

Production env vars mirror development ones.

## 📱 Usage Examples

- **Reader**: `/read/genesis/1` – Highlights, notes, AI explain
- **AI Chat**: `/ai-chat` – Ask questions about verses
- **Plans**: `/plans/genesis-7days` – Track daily progress
- **Search**: `/search` – Keyword or AI semantic
- **Favorites**: `/favorites` – Manage highlights/bookmarks
- **Settings**: `/settings` – Theme, font, sync

**Mobile**: Full PWA support – install from browser.

## 🤝 Contributing

1. Fork & clone
2. `bun install`
3. Create feature branch: `git checkout -b feature/xyz`
4. Commit: `git commit -m "feat: add xyz"`
5. Push & PR

Follow TypeScript, ESLint, and Tailwind best practices.

## 📄 License

MIT – See [LICENSE](LICENSE) for details.

## 🙏 Support

- [Convex Docs](https://docs.convex.dev)
- [Cloudflare Workers](https://developers.cloudflare.com/workers)
- Issues: GitHub Issues

Built with ❤️ for spiritual study. Contributions welcome!