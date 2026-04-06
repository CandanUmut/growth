import { Outlet, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Today', icon: '🌱' },
  { to: '/progress', label: 'Progress', icon: '📊' },
  { to: '/reading', label: 'Reading', icon: '📚' },
  { to: '/share', label: 'Share', icon: '📤' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      {/* Main content */}
      <main className="flex-1 pb-20">
        <Outlet />
      </main>

      {/* Bottom navigation bar (mobile-first) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#1a1a2e]/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-700/50 safe-area-bottom">
        <div className="max-w-2xl mx-auto flex items-center justify-around px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center py-3 px-3 rounded-xl transition-all duration-200 min-w-[60px] ${
                  isActive
                    ? 'text-warm-900 dark:text-warm-100'
                    : 'text-gray-400 dark:text-gray-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`text-xl mb-0.5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}>
                    {item.icon}
                  </span>
                  <span
                    className={`text-[10px] font-medium tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'text-warm-900 dark:text-warm-100'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-warm-900 dark:bg-warm-100" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
