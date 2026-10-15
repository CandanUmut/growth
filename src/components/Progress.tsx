import { useState } from 'react';
import { useApp } from '../App';
import { useStreak } from '../hooks/useStreak';
import Heatmap from './Heatmap';
import {
  getCurrentMonth,
  getPrevMonth,
  getNextMonth,
  formatMonth,
  toDateString,
  getWeekStart,
  getWeekDates,
  formatDateShort,
} from '../utils/dates';
import { getMonthStats, getWeekStats, getCurrentWeekStart } from '../utils/stats';
import { areaColors } from '../data/defaultAreas';
import { plural, countOf } from '../utils/plural';

const MONTHLY_REFLECTION_PROMPTS = [
  "What did I actually ship or share this month?",
  "Did my work reach anyone new?",
  "What's one connection I made that matters?",
  "What did I learn about my craft?",
  "How is my inner life? Am I running on empty?",
  "What's one thing I'll do differently next month?",
];

export default function Progress() {
  const { data, setMonthlyReview } = useApp();
  const { streak } = useStreak(data);
  const [month, setMonth] = useState(getCurrentMonth());
  const today = toDateString(new Date());

  const monthStats = getMonthStats(data, month);
  const weekStats = getWeekStats(data, getCurrentWeekStart());
  const enabledAreas = data.areas.filter((a) => a.enabled);

  const isCurrentMonth = month === getCurrentMonth();
  const canGoNext = month < getCurrentMonth();

  // Monthly review text
  const reviewKey = `${month}-review`;
  const reviewText = data.records[reviewKey]?.monthlyReview || '';

  const handleReviewChange = (text: string) => {
    setMonthlyReview(month, text);
  };

  // Max completions for progress bar scaling
  const maxByArea = Math.max(...enabledAreas.map((a) => monthStats.byArea[a.id] || 0), 1);

  return (
    <div className="page-container space-y-6">
      <div>
        <h1 className="section-title">Progress</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Your growth over time</p>
      </div>

      {/* Streak + this week summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">Current streak</p>
          <p className="font-mono text-3xl font-bold text-warm-900 dark:text-warm-100">
            {streak > 0 ? '🔥' : '✨'} {streak}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{plural(streak, 'day')}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">This week</p>
          <p className="font-mono text-3xl font-bold text-warm-900 dark:text-warm-100">
            {weekStats.totalCompleted}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{plural(weekStats.totalCompleted, 'task')} done</p>
        </div>
      </div>

      {/* Weekly breakdown */}
      <div className="card p-4">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 mb-3 text-sm">This week by area</h2>
        {enabledAreas.length === 0 ? (
          <p className="text-sm text-gray-400">No areas enabled.</p>
        ) : (
          <div className="space-y-2.5">
            {enabledAreas.map((area) => {
              const count = weekStats.byArea[area.id] || 0;
              const colors = areaColors[area.color] || areaColors['career'];
              return (
                <div key={area.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                      <span>{area.icon}</span>
                      <span>{area.name}</span>
                    </span>
                    <span className="text-xs font-mono text-gray-400 dark:text-gray-500">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        area.color === 'reach' ? 'bg-red-400' :
                        area.color === 'community' ? 'bg-teal-400' :
                        area.color === 'writing' ? 'bg-violet-400' :
                        area.color === 'focus' ? 'bg-amber-400' :
                        area.color === 'career' ? 'bg-blue-400' :
                        'bg-yellow-400'
                      }`}
                      style={{ width: `${Math.min(count * 14, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Monthly heatmap */}
      <div className="card p-4">
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setMonth(getPrevMonth(month))}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400"
            aria-label="Previous month"
          >
            ←
          </button>
          <h2 className="font-display font-semibold text-warm-900 dark:text-warm-100">
            {formatMonth(month)}
          </h2>
          <button
            onClick={() => setMonth(getNextMonth(month))}
            disabled={!canGoNext}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next month"
          >
            →
          </button>
        </div>

        <Heatmap data={data} month={month} />

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-amber-300 rounded-sm inline-block" />
            {countOf(monthStats.activeDays, 'active day')}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-300 rounded-sm inline-block" />
            {countOf(monthStats.totalCompleted, 'task')} completed
          </span>
        </div>
      </div>

      {/* Per-area monthly breakdown */}
      <div className="card p-4">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 mb-3 text-sm">
          {formatMonth(month)} by area
        </h2>
        {enabledAreas.length === 0 ? (
          <p className="text-sm text-gray-400">No areas enabled.</p>
        ) : (
          <div className="space-y-3">
            {enabledAreas.map((area) => {
              const count = monthStats.byArea[area.id] || 0;
              const pct = maxByArea > 0 ? (count / maxByArea) * 100 : 0;
              return (
                <div key={area.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
                      <span>{area.icon}</span>
                      <span>{area.name}</span>
                    </span>
                    <span className="font-mono text-sm font-medium text-gray-500 dark:text-gray-400">
                      {countOf(count, 'task')}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        area.color === 'reach' ? 'bg-red-400' :
                        area.color === 'community' ? 'bg-teal-400' :
                        area.color === 'writing' ? 'bg-violet-400' :
                        area.color === 'focus' ? 'bg-amber-400' :
                        area.color === 'career' ? 'bg-blue-400' :
                        'bg-yellow-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Monthly review */}
      <div className="card p-4 space-y-4">
        <h2 className="font-display font-semibold text-warm-900 dark:text-warm-100">
          {isCurrentMonth ? 'Monthly reflection' : `${formatMonth(month)} reflection`}
        </h2>
        <div className="space-y-2">
          {MONTHLY_REFLECTION_PROMPTS.map((prompt) => (
            <p key={prompt} className="text-xs text-gray-400 dark:text-gray-500 italic">
              · {prompt}
            </p>
          ))}
        </div>
        <textarea
          value={reviewText}
          onChange={(e) => handleReviewChange(e.target.value)}
          placeholder="Write your monthly reflection here..."
          rows={5}
          className="input resize-none"
        />
        {reviewText && (
          <p className="text-xs text-green-600 dark:text-green-400">✓ Saved</p>
        )}
      </div>
    </div>
  );
}
