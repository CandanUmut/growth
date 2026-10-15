/** "task" / "tasks" depending on the count. Pass `many` for irregular words. */
export function plural(count: number, one: string, many: string = `${one}s`): string {
  return count === 1 ? one : many;
}

/** "1 task", "3 tasks", "0 tasks". */
export function countOf(count: number, one: string, many?: string): string {
  return `${count} ${plural(count, one, many)}`;
}
