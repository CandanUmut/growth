# 🌱 GrowthPath

**Small steps. Real growth. No judgment.**

A free, open-source personal growth tracker for builders, engineers, and creators who ship but want to grow in every direction — career, reach, craft, and soul.

## Why this exists

Most habit trackers are built for perfect people. GrowthPath is built for real ones.

You ship projects but nobody finds them. You want to grow your career but don't know where to focus. You're balancing professional ambitions with personal values and spiritual practice. You tried productivity tools but they made you feel worse, not better.

GrowthPath gives you one small task per growth area every day. Complete one, complete all five — both count. Miss a day, come back the next. No shame. No guilt. Just forward.

## Features

- 📋 **Daily micro-tasks** across 5 customizable growth areas
- 🔥 **Streak tracking** — complete just 1 task to keep your streak alive
- 📝 **Daily journaling** with gentle reflection prompts
- 📊 **Weekly and monthly progress reviews** with a warm activity heatmap
- 📚 **Curated reading list** for each growth area — no fluff
- 📤 **Shareable progress summaries** — copy as text or export as JSON
- 💾 **Export/import your data** (JSON backup — your data is yours)
- 🌙 **Optional Inner Growth area** — spiritual practice, reflection, gratitude
- 🎨 **Light and dark themes** (follows system or manual override)
- 📱 **Mobile-first**, works offline, installable as a PWA
- 🔒 **100% private** — all data stays in your browser, always

## Privacy

GrowthPath stores everything in your browser's localStorage. There are no accounts, no servers, no analytics, no cookies, no tracking. Your data is yours. Period.

## Getting started

**Visit the live app:** https://candanumut.github.io/growth/

**Or run locally:**
```bash
git clone https://github.com/candanumut/growth.git
cd growth
npm install
npm run dev
```

## Growth areas

GrowthPath ships with 5 default areas (fully customizable):

1. **📡 Distribution & Reach** — Get your work in front of the people who need it
2. **🤝 Community & Network** — Build real connections, give before you ask
3. **🔍 Communication & Writing** — Write so both humans and search engines find you
4. **🎯 Strategic Focus** — Pick one thing and go deep this month
5. **🏗️ Career & Craft** — Level up your technical skills and professional growth

Plus an optional sixth:
6. **🌙 Inner Growth** — Spiritual practice, reflection, gratitude, and presence

## Philosophy

- **Support, don't judge.** Every step forward counts, even tiny ones.
- **Growth is not linear.** Bad days are part of the process.
- **The goal is not perfection — it's showing up.**
- **Free forever.** No paywalls, no accounts, no data leaves the browser.

## Tech stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** for styling
- **React Router** (HashRouter for GitHub Pages)
- **localStorage** for persistence — zero backend, zero tracking
- **GitHub Actions** for automated deployment

## Deployment

This app is deployed to GitHub Pages automatically on every push to `main` via GitHub Actions. To deploy your own fork:

1. Fork this repository
2. Update `base` in `vite.config.ts` to match your repo name
3. Enable GitHub Pages in your repo settings (Source: GitHub Actions)
4. Push to `main` — the workflow handles the rest

## Contributing

This is an open-source project built for the community. PRs welcome.

Have ideas for new growth areas, better tasks, or translations? Open an issue — we'd love to hear from you.

## License

MIT — use it, fork it, make it yours. No gatekeeping.

---

*Built with ❤️ by someone who's been in the trenches.*

*"A river cuts through rock not by power, but by persistence."*
