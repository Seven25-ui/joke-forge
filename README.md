@'
# JokeForge 🎭

**AI-powered Pinoy joke generator** — Bisaya, Tagalog, English.
Built with **Next.js 16, Groq LLM, Supabase, Tailwind CSS v4, and Framer Motion**.

🔗 **Live Demo:** [joke-forge.vercel.app](https://joke-forge.vercel.app)
📦 **Repository:** [github.com/Seven25-ui/joke-forge](https://github.com/Seven25-ui/joke-forge)

---

## ✨ Features

- 🤖 **AI Joke Generation** — Powered by Groq (`openai/gpt-oss-120b`)
- 🌏 **3 Languages** — Bisaya, Tagalog, English
- 🎭 **5 Moods** — corny, hugot, programming, office, dark-safe
- 🤪 **Dynamic Mascot** — Animated emoji per mood
- 🎨 **Dynamic Colors** — Mood-based gradients, badges, glow
- 🔥 **Trending Jokes** — Horizontal scroll of top Elo jokes
- 🏆 **Joke of the Day** — Highest Elo featured joke
- ⚔️ **Joke Battle** — Vote on pairs, live Elo updates
- 🔄 **New Battle** — Auto-generates fresh jokes if pool is low
- 🏆 **Leaderboard** — Top 50 jokes ranked by Elo (🥇🥈🥉)
- 😂 **Reactions** — Laugh, Fire, Skull (saved to DB)
- 💾 **Favorites / Saved** — Bookmark jokes (localStorage)
- 🖼️ **Share Card** — Download joke as PNG (`html2canvas-pro`)
- 📤 **Social Share** — Facebook, X/Twitter, WhatsApp, Telegram
- 🔊 **Sound Effects** — Drum roll on generate, pop on actions
- 🗣️ **Voice TTS** — Listen to jokes (Web Speech API)
- 📋 **Copy to Clipboard** — One-click copy with toast feedback
- ✨ **Premium UI** — Glassmorphism, glow, gradients, animations
- 📱 **Responsive** — Mobile-first, works on phone and desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Animations** | Framer Motion |
| **Notifications** | Sonner |
| **AI** | Groq SDK (`openai/gpt-oss-120b`) |
| **Database** | Supabase (PostgreSQL + RPC) |
| **Image Export** | html2canvas-pro |
| **Algorithm** | Elo rating system |
| **Storage** | localStorage (Favorites) |
| **Deployment** | Vercel |

---

## 🏗️ Architecture

- **Server Components** — `app/page.tsx`, `app/leaderboard/page.tsx` (direct Supabase queries)
- **Client Components** — `components/Generator.tsx`, `JokeCard.tsx`, `Mascot.tsx`, etc.
- **API Routes** — `/api/generate`, `/api/battle`, `/api/vote`, `/api/react`
- **Suspense + Streaming** — Partial prerender for Leaderboard
- **Next.js 16 Cache Components** — `instant = false` for dynamic routes
- **Elo Algorithm** — Chess-style ranking for Joke Battle
- **Supabase RPC** — `random_jokes(n)` for random battle pairs
- **Supabase View** — `leaderboard` view for top jokes

---

## 🚀 Local Setup

Clone the repo:

git clone https://github.com/Seven25-ui/joke-forge.git
cd joke-forge
npm install

Create `.env.local`:

GROQ_API_KEY=your_groq_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

Run the development server:

npm run dev

Open http://localhost:3000 in your browser.

---

## 🗄️ Database Schema

See `supabase/schema.sql` for the full schema. Includes:

- `jokes` table (content, language, mood, elo, reactions)
- `battles` table (vote history)
- `leaderboard` view (top jokes by Elo)
- `random_jokes(n)` RPC function (random battle pairs)
- `increment_reaction(joke_id, reaction_type)` RPC function

---

## 🌐 Deployment

Deployed on **Vercel** with automatic CI/CD from GitHub.

**Live:** https://joke-forge.vercel.app

---

## 📸 Screenshots

- Home page — Joke of the Day + Trending + Generator
- Joke Battle — vote on pairs with Elo
- Leaderboard — top jokes ranked
- Saved Jokes — favorites list
- Share Card — PNG preview + social share

---

## 🤘 Author

**Seven25-ui**
GitHub: [@Seven25-ui](https://github.com/Seven25-ui)

Built with 🤘 using Next.js, Groq, Supabase, and Tailwind CSS.

---

## 📄 License

MIT
'@ | Out-File -FilePath "C:\Users\user\Desktop\jokeforge\README.md" -Encoding utf8

Write-Host "README.md updated! ✅" -ForegroundColor Green