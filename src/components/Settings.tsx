import { useState } from 'react';
import { useApp } from '../App';
import type { GrowthArea } from '../types';
import { defaultAreas } from '../data/defaultAreas';

function AreaToggle({ area, onToggle, onRename }: {
  area: GrowthArea;
  onToggle: () => void;
  onRename: (name: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [nameValue, setNameValue] = useState(area.name);

  const handleRenameSubmit = () => {
    if (nameValue.trim()) {
      onRename(nameValue.trim());
    }
    setEditing(false);
  };

  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
      area.enabled
        ? 'border-gray-200 dark:border-gray-600 bg-white dark:bg-[#22223b]'
        : 'border-gray-100 dark:border-gray-700/50 bg-gray-50 dark:bg-gray-900/20 opacity-60'
    }`}>
      <span className="text-xl flex-shrink-0">{area.icon}</span>
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            value={nameValue}
            onChange={(e) => setNameValue(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={(e) => e.key === 'Enter' && handleRenameSubmit()}
            className="input py-1 text-sm"
            autoFocus
          />
        ) : (
          <div>
            <p className="text-sm font-medium text-warm-900 dark:text-warm-100">{area.name}</p>
            {area.isOptional && (
              <p className="text-xs text-gray-400 dark:text-gray-500">Optional area</p>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setEditing(!editing)}
          className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Rename area"
          title="Rename"
        >
          ✏️
        </button>
        <button
          onClick={onToggle}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${
            area.enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          role="switch"
          aria-checked={area.enabled}
          aria-label={`${area.enabled ? 'Disable' : 'Enable'} ${area.name}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
              area.enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export default function Settings() {
  const { data, updateSettings, updateAreas, clearAllData } = useApp();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleThemeChange = (theme: 'light' | 'dark' | 'auto') => {
    updateSettings({ theme });
  };

  const handleToggleArea = (areaId: string) => {
    const updated = data.areas.map((a) =>
      a.id === areaId ? { ...a, enabled: !a.enabled } : a
    );
    updateAreas(updated);
  };

  const handleRenameArea = (areaId: string, name: string) => {
    const updated = data.areas.map((a) =>
      a.id === areaId ? { ...a, name } : a
    );
    updateAreas(updated);
  };

  const handleResetAreas = () => {
    updateAreas(defaultAreas);
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearConfirm(false);
  };

  return (
    <div className="page-container space-y-6">
      <div>
        <h1 className="section-title">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Make it yours</p>
      </div>

      {/* Theme */}
      <div className="card p-4 space-y-3">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 text-sm">Appearance</h2>
        <div className="flex gap-2">
          {(['light', 'auto', 'dark'] as const).map((theme) => (
            <button
              key={theme}
              onClick={() => handleThemeChange(theme)}
              className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium border transition-all ${
                data.settings.theme === theme
                  ? 'border-warm-900 dark:border-warm-100 bg-warm-900 dark:bg-warm-100 text-white dark:text-warm-900'
                  : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {theme === 'light' ? '☀️ Light' : theme === 'dark' ? '🌙 Dark' : '🌓 Auto'}
            </button>
          ))}
        </div>
      </div>

      {/* Growth areas */}
      <div className="card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-warm-900 dark:text-warm-100 text-sm">Growth areas</h2>
          <button
            onClick={handleResetAreas}
            className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            Reset to defaults
          </button>
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Enable or disable areas. You can also rename them to match your goals.
        </p>
        <div className="space-y-2">
          {data.areas.map((area) => (
            <AreaToggle
              key={area.id}
              area={area}
              onToggle={() => handleToggleArea(area.id)}
              onRename={(name) => handleRenameArea(area.id, name)}
            />
          ))}
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500 italic">
          💡 The Inner Growth area is optional and non-prescriptive — enable it whenever feels right.
        </p>
      </div>

      {/* About */}
      <div className="card p-4 space-y-3">
        <h2 className="font-semibold text-warm-900 dark:text-warm-100 text-sm">About GrowthPath</h2>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <p>Version 1.0.0 · MIT License</p>
          <p>All data stays on your device. No tracking. No servers. Ever.</p>
          <p className="font-display italic text-warm-900 dark:text-warm-100">
            "A river cuts through rock not by power, but by persistence."
          </p>
        </div>
        <a
          href="https://github.com/candanumut/growth"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex"
        >
          ⭐ View on GitHub
        </a>
      </div>

      {/* Danger zone */}
      <div className="card p-4 space-y-3 border-red-100 dark:border-red-900/30">
        <h2 className="font-semibold text-red-600 dark:text-red-400 text-sm">Danger zone</h2>
        {!showClearConfirm ? (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="btn-secondary text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-950/20"
          >
            🗑️ Clear all data
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-red-700 dark:text-red-300 font-medium">
              This will permanently delete all your progress, journal entries, and settings. There is no undo.
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleClearData}
                className="flex-1 py-2 px-3 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                Yes, delete everything
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-4 space-y-1">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Built with ❤️ by people who get it.
        </p>
        <p className="text-xs text-gray-300 dark:text-gray-600">
          GrowthPath is free forever. No paywalls. No accounts.
        </p>
      </div>
    </div>
  );
}
