import { useMemo } from 'react';
import type { AppData } from '../types';
import { toDateString, subtractDays } from '../utils/dates';

export function useStreak(data: AppData): { streak: number; isNewStreak: boolean } {
  return useMemo(() => {
    const today = toDateString(new Date());
    let streak = 0;
    let isNewStreak = false;

    // Walk backwards from today
    let checkDate = today;
    while (true) {
      const record = data.records[checkDate];
      const hasCompletion = record && record.completedTasks.length > 0;

      if (!hasCompletion) {
        // If today has no completions, check yesterday to see if streak was active
        if (checkDate === today) {
          // Check yesterday
          const yesterday = subtractDays(today, 1);
          const yRecord = data.records[yesterday];
          if (yRecord && yRecord.completedTasks.length > 0) {
            // Streak was alive yesterday — continue from there
            checkDate = yesterday;
            continue;
          }
        }
        break;
      }

      streak++;
      if (streak === 1 && checkDate === today) {
        isNewStreak = true;
      }
      checkDate = subtractDays(checkDate, 1);
    }

    return { streak, isNewStreak };
  }, [data]);
}
