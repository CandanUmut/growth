import { useApp } from '../App';
import { useStreak } from '../hooks/useStreak';
import { plural } from '../utils/plural';

export default function StreakCounter() {
  const { data } = useApp();
  const { streak } = useStreak(data);

  const getMessage = () => {
    if (streak === 0) return 'Start your streak today';
    if (streak === 1) return 'Day one. The hardest and most important.';
    if (streak < 7) return `${streak} days and counting. Keep going.`;
    if (streak < 14) return 'A whole week. You\'re building something real.';
    if (streak < 30) return 'Two weeks strong. Consistency is your superpower.';
    if (streak < 60) return 'A full month. Incredible.';
    return `${streak} days. You are unstoppable.`;
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`flex items-center gap-2 ${streak > 0 ? 'animate-streak-pulse' : ''}`}>
        <span className="text-2xl">{streak > 0 ? '🔥' : '✨'}</span>
        <div>
          <p className="font-mono text-2xl font-bold text-warm-900 dark:text-warm-100 leading-none">
            {streak}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            {plural(streak, 'day')}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-snug">
        {getMessage()}
      </p>
    </div>
  );
}
