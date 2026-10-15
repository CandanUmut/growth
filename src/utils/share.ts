import type { AppData } from '../types';
import { toDateString, formatMonth, getCurrentMonth } from './dates';
import { getMonthStats, getCurrentWeekStart, getWeekStats } from './stats';
import { countOf } from './plural';

export function generateShareText(data: AppData, streak: number): string {
  const today = toDateString(new Date());
  const currentMonth = getCurrentMonth();
  const monthStats = getMonthStats(data, currentMonth);
  const weekStats = getWeekStats(data, getCurrentWeekStart());

  const enabledAreas = data.areas.filter((a) => a.enabled);
  const areaNames = enabledAreas.map((a) => `${a.icon} ${a.name}`).join(', ');

  const lines = [
    `🌱 GrowthPath — ${today}`,
    ``,
    `🔥 Current streak: ${countOf(streak, 'day')}`,
    `📅 This week: ${countOf(weekStats.totalCompleted, 'task')} completed (${weekStats.activeDays}/7 days active)`,
    `📊 This month: ${countOf(monthStats.totalCompleted, 'task')} across ${countOf(monthStats.activeDays, 'active day')}`,
    ``,
    `Growth areas:`,
    ...enabledAreas.map((area) => {
      const count = monthStats.byArea[area.id] || 0;
      return `  ${area.icon} ${area.name}: ${countOf(count, 'task')}`;
    }),
    ``,
    `A river cuts through rock not by power, but by persistence.`,
    ``,
    `Track your growth (free, private, open-source):`,
    `https://candanumut.github.io/growth/`,
  ];

  return lines.join('\n');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
}

export function exportData(data: AppData): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `growthpath-backup-${toDateString(new Date())}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importData(file: File): Promise<AppData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as AppData;
        resolve(data);
      } catch {
        reject(new Error('Invalid backup file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
