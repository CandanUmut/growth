import type { AppData, WeekStats, MonthStats } from '../types';
import {
  getWeekStart,
  getWeekDates,
  getMonthDates,
  toDateString,
  subtractDays,
} from './dates';

export function getWeekStats(data: AppData, weekStart: string): WeekStats {
  const dates = getWeekDates(weekStart);
  const byArea: Record<string, number> = {};
  let totalCompleted = 0;
  let activeDays = 0;
  let journalCount = 0;

  for (const date of dates) {
    const record = data.records[date];
    if (!record) continue;

    if (record.completedTasks.length > 0) activeDays++;
    if (record.journalEntry?.trim()) journalCount++;

    for (const task of record.completedTasks) {
      totalCompleted++;
      byArea[task.areaId] = (byArea[task.areaId] || 0) + 1;
    }
  }

  return {
    weekStart,
    weekEnd: dates[6],
    totalCompleted,
    byArea,
    activeDays,
    journalCount,
  };
}

export function getMonthStats(data: AppData, month: string): MonthStats {
  const dates = getMonthDates(month);
  const byArea: Record<string, number> = {};
  let totalCompleted = 0;
  const activeDates: string[] = [];

  for (const date of dates) {
    const record = data.records[date];
    if (!record) continue;

    if (record.completedTasks.length > 0) {
      activeDates.push(date);
    }

    for (const task of record.completedTasks) {
      totalCompleted++;
      byArea[task.areaId] = (byArea[task.areaId] || 0) + 1;
    }
  }

  return {
    month,
    totalCompleted,
    byArea,
    activeDays: activeDates.length,
    activeDates,
  };
}

export function getCurrentWeekStart(): string {
  return getWeekStart(toDateString(new Date()));
}

export function getRecentWeeks(count: number): string[] {
  const today = toDateString(new Date());
  const thisWeek = getWeekStart(today);
  const weeks: string[] = [thisWeek];
  for (let i = 1; i < count; i++) {
    weeks.push(subtractDays(weeks[weeks.length - 1], 7));
  }
  return weeks.reverse();
}
