import { useApp } from '../App';
import { useStreak } from '../hooks/useStreak';
import { formatDateLong } from '../utils/dates';
import TaskCard from './TaskCard';
import QuoteBar from './QuoteBar';
import StreakCounter from './StreakCounter';
import Journal from './Journal';
import { plural } from '../utils/plural';

const welcomeBackMessages = [
  "Welcome back. Streaks reset, but growth doesn't. Let's go.",
  "You're back. That's what matters most. Let's make today count.",
  "No streak, no problem. The comeback is always part of the story.",
  "Today is a fresh start. Everything you've learned is still with you.",
  "Welcome back. The path continues — always.",
];

export default function Dashboard() {
  const { data, today } = useApp();
  const { streak } = useStreak(data);

  const enabledAreas = data.areas.filter((a) => a.enabled);

  // Count today's completions
  const todayRecord = data.records[today];
  const completedCount = todayRecord?.completedTasks.length || 0;
  const totalAreas = enabledAreas.length;
  const allDone = completedCount >= totalAreas;

  // Check if we had a recent streak reset (missed yesterday, had something before)
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  const hadYesterday = (data.records[yesterdayStr]?.completedTasks.length || 0) > 0;
  const showWelcomeBack = streak === 0 && !hadYesterday && Object.keys(data.records).length > 0;

  const welcomeMsg = welcomeBackMessages[Math.floor(Math.random() * welcomeBackMessages.length)];

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
            {formatDateLong(today)}
          </p>
          <h1 className="font-display text-2xl font-semibold text-warm-900 dark:text-warm-100">
            {allDone ? '🎉 You did it!' : completedCount > 0 ? '🌱 Keep going' : 'Today\'s growth'}
          </h1>
        </div>
        <StreakCounter />
      </div>

      {/* Welcome back message */}
      {showWelcomeBack && (
        <div className="card p-4 border-l-4 border-l-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30">
          <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">{welcomeMsg}</p>
        </div>
      )}

      {/* All done celebration */}
      {allDone && (
        <div className="card p-4 border-l-4 border-l-green-400 bg-green-50 dark:bg-green-950/20 border-green-100 dark:border-green-900/30">
          <p className="font-medium text-green-800 dark:text-green-200 mb-1">All areas complete!</p>
          <p className="text-sm text-green-700 dark:text-green-300">
            You showed up fully today. That's rare and worth celebrating.
          </p>
        </div>
      )}

      {/* Progress bar */}
      {totalAreas > 0 && (
        <div>
          <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 mb-1.5">
            <span>Today's progress</span>
            <span>{completedCount}/{totalAreas} {plural(totalAreas, 'area')}</span>
          </div>
          <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-400 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${totalAreas > 0 ? (completedCount / totalAreas) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      {/* Quote */}
      <QuoteBar />

      {/* Task cards */}
      {enabledAreas.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-gray-400 dark:text-gray-500 mb-3">No growth areas enabled.</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Go to Settings to enable the areas you want to track.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <h2 className="font-medium text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
            Today's tasks
          </h2>
          {enabledAreas.map((area) => (
            <TaskCard key={area.id} area={area} />
          ))}
        </div>
      )}

      {/* Journal */}
      <div className="pt-2">
        <Journal />
      </div>

      {/* Philosophy reminder */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-400 dark:text-gray-500 italic">
          Complete just one task to keep your streak. Every step counts.
        </p>
      </div>
    </div>
  );
}
