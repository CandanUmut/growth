import { useState, useRef } from 'react';
import { useApp } from '../App';
import { useStreak } from '../hooks/useStreak';
import { generateShareText, copyToClipboard, exportData, importData } from '../utils/share';
import { toDateString, formatMonth, getCurrentMonth } from '../utils/dates';
import { getMonthStats } from '../utils/stats';
import { plural } from '../utils/plural';

export default function Share() {
  const { data, importAppData } = useApp();
  const { streak } = useStreak(data);
  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const shareText = generateShareText(data, streak);
  const currentMonth = getCurrentMonth();
  const monthStats = getMonthStats(data, currentMonth);
  const enabledAreas = data.areas.filter((a) => a.enabled);

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExport = () => {
    exportData(data);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    setImportSuccess(false);
    try {
      const imported = await importData(file);
      importAppData(imported);
      setImportSuccess(true);
      setTimeout(() => setImportSuccess(false), 3000);
    } catch (err) {
      setImportError('Could not import file. Make sure it\'s a valid GrowthPath backup.');
    }
    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="page-container space-y-6">
      <div>
        <h1 className="section-title">Share & Export</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Share your progress or back up your data
        </p>
      </div>

      {/* Progress summary card */}
      <div className="card p-5 space-y-4 bg-gradient-to-br from-warm-900 to-[#2d2d44] dark:from-[#22223b] dark:to-[#2d2d44] text-warm-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs opacity-60 mb-0.5">GrowthPath</p>
            <p className="font-display text-lg font-semibold">Progress Summary</p>
          </div>
          <span className="text-3xl">🌱</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 rounded-xl bg-white/10">
            <p className="font-mono text-2xl font-bold">{streak > 0 ? `🔥${streak}` : '—'}</p>
            <p className="text-xs opacity-60 mt-0.5">streak</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/10">
            <p className="font-mono text-2xl font-bold">{monthStats.totalCompleted}</p>
            <p className="text-xs opacity-60 mt-0.5">this month</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/10">
            <p className="font-mono text-2xl font-bold">{monthStats.activeDays}</p>
            <p className="text-xs opacity-60 mt-0.5">{plural(monthStats.activeDays, 'active day')}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {enabledAreas.map((area) => {
            const count = monthStats.byArea[area.id] || 0;
            return (
              <div key={area.id} className="flex items-center justify-between text-sm">
                <span className="opacity-80">{area.icon} {area.name}</span>
                <span className="font-mono opacity-60">{count}</span>
              </div>
            );
          })}
        </div>

        <p className="text-xs opacity-40 italic text-center font-display">
          "A river cuts through rock not by power, but by persistence."
        </p>
      </div>

      {/* Copy text */}
      <div className="card p-4 space-y-3">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 text-sm">Share as text</h2>
        <pre className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
          {shareText}
        </pre>
        <button
          onClick={handleCopy}
          className={`btn-secondary w-full ${copied ? 'text-green-600 dark:text-green-400 border-green-300 dark:border-green-700' : ''}`}
        >
          {copied ? '✓ Copied to clipboard!' : '📋 Copy to clipboard'}
        </button>
      </div>

      {/* Data management */}
      <div className="card p-4 space-y-4">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 text-sm">Data backup</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          Since all your data lives in your browser, you can export a backup to keep it safe or move it to a new device.
        </p>

        <div className="space-y-2">
          <button onClick={handleExport} className="btn-secondary w-full">
            💾 Export data as JSON
          </button>

          <button onClick={handleImportClick} className="btn-secondary w-full">
            📂 Import from backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportFile}
            className="hidden"
            aria-label="Import backup file"
          />

          {importError && (
            <p className="text-xs text-red-500 dark:text-red-400 p-2 bg-red-50 dark:bg-red-950/20 rounded-lg">
              ⚠️ {importError}
            </p>
          )}
          {importSuccess && (
            <p className="text-xs text-green-600 dark:text-green-400 p-2 bg-green-50 dark:bg-green-950/20 rounded-lg">
              ✓ Data imported successfully!
            </p>
          )}
        </div>
      </div>

      {/* Privacy note */}
      <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
        <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-1">🔒 Your data is private</h3>
        <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
          GrowthPath stores everything in your browser's localStorage. Nothing is sent to any server. When you share, you choose what to share. The export file contains everything — keep it somewhere safe.
        </p>
      </div>
    </div>
  );
}
