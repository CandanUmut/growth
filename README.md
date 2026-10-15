# 🌱 GrowthPath

A free daily growth tracker for builders, engineers and makers: one small task a day in each of five areas (reach, community, writing, focus, craft), plus a journal, a streak and a monthly heatmap.

### [Open the app →](https://candanumut.github.io/growth/)

Works on your phone; add it to your home screen and it works offline.

<p>
  <img src="docs/screenshots/landing.png" alt="Landing page: Small steps. Real growth. No judgment." width="260" />
  <img src="docs/screenshots/today.png" alt="Today: one small task per growth area, with a streak" width="260" />
  <img src="docs/screenshots/progress.png" alt="Progress: weekly totals by area and a monthly heatmap" width="260" />
</p>

## What you get

- **One small task per area, every day**, across 5 areas you can rename or switch off (plus an optional Inner Growth area). Do one or all five; both count.
- **A forgiving streak**: one task keeps it alive, and missing a day gets a "welcome back", not a guilt trip.
- **A daily journal** with gentle prompts, and a monthly reflection.
- **Weekly and monthly progress** with a heatmap of the days you showed up.
- **A curated reading list** for each area.
- **Share and back up**: copy a text summary, or export and import all your data as JSON.

**Private by design**: no account, no server, no analytics, no cookies. Everything you enter stays in your browser's localStorage and only leaves it when you copy or export it yourself. The page loads its fonts from Google Fonts; links in the reading list open other websites when you tap them.

## Why this exists

Most habit trackers are built for perfect people. GrowthPath is built for real ones.

You ship projects but nobody finds them. You want to grow your career but don't know where to focus. You're balancing professional ambitions with personal values and spiritual practice. You tried productivity tools but they made you feel worse, not better.

GrowthPath gives you one small task per growth area every day. Complete one, complete all five — both count. Miss a day, come back the next. No shame. No guilt. Just forward.

## Run it yourself

```bash
git clone https://github.com/CandanUmut/growth.git
cd growth
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/ (includes the offline service worker)
npm run preview  # serve the build locally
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
- **Service worker** (`src/sw.template.js`, built by a small plugin in `vite.config.ts`) so the app opens offline
- **GitHub Actions** for automated deployment

## Deployment

This app is deployed to GitHub Pages automatically on every push to `main` via GitHub Actions. To deploy your own fork:

1. Fork this repository
2. Update `base` in `vite.config.ts` to match your repo name, and the `/growth/` paths and live URLs in `index.html`, `public/manifest.json`, `public/robots.txt` and `public/sitemap.xml`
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
