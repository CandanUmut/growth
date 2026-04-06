import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col animate-fade-in">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 pt-16 pb-12 text-center">
        <div className="max-w-lg mx-auto">
          <div className="mb-6 text-5xl">🌱</div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-warm-900 dark:text-warm-100 leading-tight mb-4 text-balance">
            Small steps.<br />
            Real growth.<br />
            No judgment.
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 max-w-md mx-auto">
            A free personal growth tracker for builders who ship but want to grow in every direction — career, reach, craft, and soul.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-shadow"
          >
            Start Growing →
          </button>
          <p className="mt-4 text-sm text-gray-400 dark:text-gray-500">
            No signup. No email. No tracking. Just start.
          </p>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="px-6 pb-12">
        <div className="max-w-lg mx-auto">
          <div className="card p-6 space-y-4 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-wider">Today</p>
                <p className="font-display text-lg font-semibold text-warm-900 dark:text-warm-100">Sunday, April 6</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 dark:text-gray-500">Streak</p>
                <p className="font-mono text-2xl font-bold text-warm-900 dark:text-warm-100">🔥 7</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { icon: '📡', name: 'Distribution', task: 'Post one project to a relevant subreddit', color: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/50', badge: 'action', badgeColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300', checked: true },
                { icon: '🤝', name: 'Community', task: 'Comment meaningfully on an open-source project', color: 'bg-teal-50 dark:bg-teal-950/30 border-teal-200 dark:border-teal-800/50', badge: 'action', badgeColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300', checked: false },
                { icon: '🎯', name: 'Strategic Focus', task: 'Write down your ONE priority for this month', color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50', badge: 'reflection', badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300', checked: false },
              ].map((item) => (
                <div key={item.name} className={`flex items-start gap-3 p-3 rounded-xl border ${item.color} transition-all`}>
                  <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${item.checked ? 'bg-green-500 border-green-500' : 'border-gray-300 dark:border-gray-600'}`}>
                    {item.checked && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{item.icon}</span>
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.name}</span>
                      <span className={`badge text-xs ${item.badgeColor}`}>{item.badge}</span>
                    </div>
                    <p className={`text-sm leading-snug ${item.checked ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-200'}`}>{item.task}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-gray-400 dark:text-gray-500 italic">
              "Consistency is more important than intensity. Show up every day."
            </p>
          </div>
        </div>
      </section>

      {/* What this is */}
      <section className="px-6 py-12 bg-white/50 dark:bg-white/5">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="font-display text-2xl font-semibold text-warm-900 dark:text-warm-100 mb-6">What is GrowthPath?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-8">
            {[
              { icon: '📋', title: 'Daily micro-tasks', desc: 'One small task per growth area. Complete one to keep your streak.' },
              { icon: '🔥', title: 'Streak tracking', desc: 'We track showing up — not perfection. One task counts.' },
              { icon: '📝', title: 'Daily journaling', desc: 'Reflect on what moved forward and what you\'re grateful for.' },
              { icon: '📊', title: 'Monthly reviews', desc: 'See your patterns over time with a warm activity heatmap.' },
              { icon: '📚', title: 'Curated reading', desc: 'Books and resources organized by your growth area — no fluff.' },
              { icon: '🔒', title: '100% private', desc: 'All data stays in your browser. Zero tracking. Zero servers.' },
            ].map((item) => (
              <div key={item.title} className="card p-4">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h3 className="font-medium text-warm-900 dark:text-warm-100 mb-1 text-sm">{item.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {['100% free', '100% private', '100% open source', 'No signup', 'Works offline', 'Mobile-first'].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 rounded-full text-xs font-medium border border-green-200 dark:border-green-800/50">
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="px-6 py-12">
        <div className="max-w-lg mx-auto">
          <h2 className="font-display text-2xl font-semibold text-warm-900 dark:text-warm-100 mb-6 text-center">Who is this for?</h2>
          <div className="space-y-3">
            {[
              { icon: '🚀', text: 'Builders who ship projects but struggle to reach the people who need them' },
              { icon: '👨‍💻', text: 'Engineers growing their careers but feeling invisible or stuck' },
              { icon: '⚖️', text: 'Anyone balancing professional ambitions with personal and spiritual values' },
              { icon: '🔄', text: 'People who tried habit trackers but found them too rigid or judgmental' },
              { icon: '✨', text: 'Creators who want to grow in every direction — not just ship more stuff' },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-12 bg-warm-900 dark:bg-[#22223b] text-warm-100">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="font-display text-2xl font-semibold mb-8">Our philosophy</h2>
          <div className="space-y-6">
            {[
              { headline: "We don't track perfection. We track showing up.", body: "A 1% day still counts. A rest day still counts. Coming back after a week off still counts." },
              { headline: "Growth happens in five dimensions, not one.", body: "Your career, your craft, your reach, your connections, and your inner life all matter. Not equally every day — but all of them over time." },
              { headline: "Growth is not linear. Bad days are part of the process.", body: "Streaks reset. That's okay. The app will never shame you. It will just say: welcome back, let's go." },
            ].map((item) => (
              <div key={item.headline} className="text-left p-5 rounded-2xl bg-white/10">
                <h3 className="font-display font-semibold text-lg mb-2 text-warm-100">{item.headline}</h3>
                <p className="text-warm-100/70 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 text-center">
        <div className="max-w-sm mx-auto">
          <p className="font-display text-3xl font-semibold text-warm-900 dark:text-warm-100 mb-4 text-balance">
            Ready to start growing?
          </p>
          <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
            No account needed. Your data lives on your device. Start in seconds.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-shadow"
          >
            Start Growing →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-gray-100 dark:border-gray-700/50 text-center">
        <div className="max-w-lg mx-auto">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Built with ❤️ by people who get it.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 dark:text-gray-500">
            <a
              href="https://github.com/candanumut/growth"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-warm-900 dark:hover:text-warm-100 transition-colors"
            >
              Open source on GitHub
            </a>
            <span>·</span>
            <span>MIT License</span>
            <span>·</span>
            <span>Free forever</span>
          </div>
          <p className="mt-4 text-xs text-gray-300 dark:text-gray-600 italic font-display">
            "A river cuts through rock not by power, but by persistence."
          </p>
        </div>
      </footer>
    </div>
  );
}
