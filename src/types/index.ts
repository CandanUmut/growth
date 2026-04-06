// Growth area definition
export interface GrowthArea {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string; // Tailwind color key
  enabled: boolean;
  isOptional?: boolean;
  tasks: Task[];
  customTasks?: Task[];
}

// Task definition
export interface Task {
  id: string;
  text: string;
  type: 'action' | 'research' | 'reflection';
}

// Daily completion record
export interface DayRecord {
  date: string; // YYYY-MM-DD
  completedTasks: CompletedTask[];
  journalEntry: string;
  monthlyReview?: string;
}

export interface CompletedTask {
  areaId: string;
  taskId: string;
  completedAt: string; // ISO timestamp
}

// App-wide data stored in localStorage
export interface AppData {
  areas: GrowthArea[];
  records: Record<string, DayRecord>; // keyed by YYYY-MM-DD
  settings: AppSettings;
  createdAt: string;
  lastUpdated: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  language: 'en';
  enableInnerGrowth: boolean;
  hasSeenOnboarding: boolean;
}

// For the reading list
export interface ReadingItem {
  title: string;
  author?: string;
  note: string;
  url?: string;
  isFree?: boolean;
}

export interface ReadingSection {
  areaId: string;
  areaName: string;
  icon: string;
  items: ReadingItem[];
}

// Stats
export interface WeekStats {
  weekStart: string;
  weekEnd: string;
  totalCompleted: number;
  byArea: Record<string, number>;
  activeDays: number;
  journalCount: number;
}

export interface MonthStats {
  month: string; // YYYY-MM
  totalCompleted: number;
  byArea: Record<string, number>;
  activeDays: number;
  activeDates: string[];
}
