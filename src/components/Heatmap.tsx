import type { AppData } from '../types';
import { getMonthDates, getDayIndex, formatDateShort, toDateString } from '../utils/dates';
import { countOf } from '../utils/plural';

interface HeatmapProps {
  data: AppData;
  month: string; // YYYY-MM
}

function getIntensity(count: number): string {
  if (count === 0) return 'bg-gray-100 dark:bg-gray-800/60';
  if (count === 1) return 'bg-amber-200 dark:bg-amber-800/60';
  if (count === 2) return 'bg-amber-300 dark:bg-amber-700/70';
  if (count === 3) return 'bg-orange-400 dark:bg-orange-600/80';
  return 'bg-orange-500 dark:bg-orange-500';
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Heatmap({ data, month }: HeatmapProps) {
  const dates = getMonthDates(month);
  const today = toDateString(new Date());

  // Build a week-grid (first Sunday of the view)
  const firstDate = dates[0];
  const firstDayIndex = getDayIndex(firstDate); // 0=Sun

  // Fill with null padding for the first week
  const cells: (string | null)[] = [
    ...Array(firstDayIndex).fill(null),
    ...dates,
  ];

  // Pad to complete last week
  while (cells.length % 7 !== 0) cells.push(null);

  // Split into weeks
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="text-center text-[10px] text-gray-400 dark:text-gray-600 font-mono">
            {label[0]}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="space-y-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {week.map((date, di) => {
              if (!date) {
                return <div key={`empty-${wi}-${di}`} className="heatmap-cell opacity-0" />;
              }

              const record = data.records[date];
              const count = record?.completedTasks.length || 0;
              const isToday = date === today;
              const isFuture = date > today;

              return (
                <div
                  key={date}
                  title={`${formatDateShort(date)}: ${countOf(count, 'task')} completed`}
                  aria-label={`${formatDateShort(date)}: ${countOf(count, 'task')} completed`}
                  role="img"
                  className={`heatmap-cell ${
                    isFuture
                      ? 'bg-gray-50 dark:bg-gray-900/30 opacity-40'
                      : getIntensity(count)
                  } ${isToday ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-[#1a1a2e]' : ''}`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 justify-end">
        <span className="text-[10px] text-gray-400 dark:text-gray-600">Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div key={level} className={`w-3 h-3 rounded-sm ${getIntensity(level)}`} />
        ))}
        <span className="text-[10px] text-gray-400 dark:text-gray-600">More</span>
      </div>
    </div>
  );
}
