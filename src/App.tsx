import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import type { AppData, DayRecord, CompletedTask, AppSettings, GrowthArea } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { defaultAreas } from './data/defaultAreas';
import { toDateString } from './utils/dates';
import Layout from './components/Layout';
import Landing from './components/Landing';

const Dashboard = React.lazy(() => import('./components/Dashboard'));
const Progress = React.lazy(() => import('./components/Progress'));
const Reading = React.lazy(() => import('./components/Reading'));
const Share = React.lazy(() => import('./components/Share'));
const Settings = React.lazy(() => import('./components/Settings'));

// --- App Context ---
interface AppContextValue {
  data: AppData;
  today: string;
  toggleTask: (areaId: string, taskId: string) => void;
  setJournalEntry: (date: string, text: string) => void;
  setMonthlyReview: (date: string, text: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  updateAreas: (areas: GrowthArea[]) => void;
  importAppData: (data: AppData) => void;
  clearAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

function createInitialData(): AppData {
  return {
    areas: defaultAreas,
    records: {},
    settings: {
      theme: 'auto',
      language: 'en',
      enableInnerGrowth: false,
      hasSeenOnboarding: false,
    },
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
  };
}

const STORAGE_KEY = 'growthpath-data';

export default function App() {
  const [data, setData] = useLocalStorage<AppData>(STORAGE_KEY, createInitialData());
  useTheme(data.settings);

  const today = toDateString(new Date());

  const updateData = useCallback((updater: (prev: AppData) => AppData) => {
    setData((prev) => {
      const next = updater(prev);
      return { ...next, lastUpdated: new Date().toISOString() };
    });
  }, [setData]);

  const toggleTask = useCallback((areaId: string, taskId: string) => {
    updateData((prev) => {
      const record: DayRecord = prev.records[today] || {
        date: today,
        completedTasks: [],
        journalEntry: '',
      };

      const exists = record.completedTasks.find(
        (t) => t.areaId === areaId && t.taskId === taskId
      );

      const completedTasks: CompletedTask[] = exists
        ? record.completedTasks.filter((t) => !(t.areaId === areaId && t.taskId === taskId))
        : [...record.completedTasks, { areaId, taskId, completedAt: new Date().toISOString() }];

      return {
        ...prev,
        records: {
          ...prev.records,
          [today]: { ...record, completedTasks },
        },
      };
    });
  }, [today, updateData]);

  const setJournalEntry = useCallback((date: string, text: string) => {
    updateData((prev) => {
      const record: DayRecord = prev.records[date] || {
        date,
        completedTasks: [],
        journalEntry: '',
      };
      return {
        ...prev,
        records: {
          ...prev.records,
          [date]: { ...record, journalEntry: text },
        },
      };
    });
  }, [updateData]);

  const setMonthlyReview = useCallback((month: string, text: string) => {
    // Store monthly review with key like "2024-03-review"
    updateData((prev) => {
      const key = `${month}-review`;
      const record: DayRecord = prev.records[key] || {
        date: key,
        completedTasks: [],
        journalEntry: '',
        monthlyReview: '',
      };
      return {
        ...prev,
        records: {
          ...prev.records,
          [key]: { ...record, monthlyReview: text },
        },
      };
    });
  }, [updateData]);

  const updateSettings = useCallback((settings: Partial<AppSettings>) => {
    updateData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  }, [updateData]);

  const updateAreas = useCallback((areas: GrowthArea[]) => {
    updateData((prev) => ({ ...prev, areas }));
  }, [updateData]);

  const importAppData = useCallback((imported: AppData) => {
    setData(imported);
  }, [setData]);

  const clearAllData = useCallback(() => {
    setData(createInitialData());
  }, [setData]);

  const ctx: AppContextValue = {
    data,
    today,
    toggleTask,
    setJournalEntry,
    setMonthlyReview,
    updateSettings,
    updateAreas,
    importAppData,
    clearAllData,
  };

  return (
    <AppContext.Provider value={ctx}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<Layout />}>
            <Route
              path="/dashboard"
              element={
                <React.Suspense fallback={<PageLoader />}>
                  <Dashboard />
                </React.Suspense>
              }
            />
            <Route
              path="/progress"
              element={
                <React.Suspense fallback={<PageLoader />}>
                  <Progress />
                </React.Suspense>
              }
            />
            <Route
              path="/reading"
              element={
                <React.Suspense fallback={<PageLoader />}>
                  <Reading />
                </React.Suspense>
              }
            />
            <Route
              path="/share"
              element={
                <React.Suspense fallback={<PageLoader />}>
                  <Share />
                </React.Suspense>
              }
            />
            <Route
              path="/settings"
              element={
                <React.Suspense fallback={<PageLoader />}>
                  <Settings />
                </React.Suspense>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppContext.Provider>
  );
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-warm-900/20 dark:border-warm-100/20 border-t-warm-900 dark:border-t-warm-100 rounded-full animate-spin" />
    </div>
  );
}
