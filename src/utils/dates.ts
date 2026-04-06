// All date operations use YYYY-MM-DD strings to avoid timezone issues

export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromDateString(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function subtractDays(dateStr: string, days: number): string {
  const date = fromDateString(dateStr);
  date.setDate(date.getDate() - days);
  return toDateString(date);
}

export function addDays(dateStr: string, days: number): string {
  const date = fromDateString(dateStr);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

export function formatDateLong(dateStr: string): string {
  const date = fromDateString(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateStr: string): string {
  const date = fromDateString(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  const date = new Date(y, m - 1, 1);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

export function getWeekStart(dateStr: string): string {
  const date = fromDateString(dateStr);
  const day = date.getDay(); // 0 = Sunday
  date.setDate(date.getDate() - day);
  return toDateString(date);
}

export function getWeekDates(weekStart: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

export function getMonthDates(month: string): string[] {
  const [y, m] = month.split('-').map(Number);
  const firstDay = new Date(y, m - 1, 1);
  const lastDay = new Date(y, m, 0);
  const dates: string[] = [];
  const cur = new Date(firstDay);
  while (cur <= lastDay) {
    dates.push(toDateString(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return dates;
}

export function getCurrentMonth(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
}

export function getPrevMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  const date = new Date(y, m - 2, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getNextMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  const date = new Date(y, m, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getDayIndex(dateStr: string): number {
  const date = fromDateString(dateStr);
  return date.getDay(); // 0 = Sunday
}

export function isSameMonth(dateStr: string, month: string): boolean {
  return dateStr.startsWith(month);
}

// Get the task index for a given date (cycles through tasks)
export function getTaskIndexForDate(dateStr: string, taskCount: number): number {
  // Use a simple hash of the date string for deterministic but varied selection
  const [y, m, d] = dateStr.split('-').map(Number);
  const dayOfYear = Math.floor(
    (new Date(y, m - 1, d).getTime() - new Date(y, 0, 1).getTime()) / 86400000
  );
  return dayOfYear % taskCount;
}
