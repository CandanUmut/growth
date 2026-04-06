import { useState, useEffect, useRef } from 'react';
import { useApp } from '../App';
import { formatDateShort, subtractDays } from '../utils/dates';

const JOURNAL_PROMPT = "What moved forward today? What did you resist? What are you grateful for?";

export default function Journal() {
  const { data, today, setJournalEntry } = useApp();
  const [showPrevious, setShowPrevious] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentEntry = data.records[today]?.journalEntry || '';

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJournalEntry(today, e.target.value);
    // Auto-resize
    const ta = e.target;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
  };

  // Auto-resize on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currentEntry]);

  // Get recent entries (last 7 days)
  const recentEntries = Array.from({ length: 7 }, (_, i) => {
    const date = subtractDays(today, i + 1);
    const entry = data.records[date]?.journalEntry;
    if (!entry?.trim()) return null;
    return { date, text: entry };
  }).filter(Boolean) as { date: string; text: string }[];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-semibold text-warm-900 dark:text-warm-100 mb-1">
          Today's journal
        </h2>
        <p className="text-xs text-gray-400 dark:text-gray-500 italic">{JOURNAL_PROMPT}</p>
      </div>

      <div className="card p-4">
        <textarea
          ref={textareaRef}
          value={currentEntry}
          onChange={handleChange}
          placeholder={JOURNAL_PROMPT}
          rows={4}
          className="w-full bg-transparent text-sm text-warm-900 dark:text-warm-100 placeholder-gray-400 dark:placeholder-gray-600 resize-none focus:outline-none leading-relaxed"
          style={{ minHeight: '100px' }}
        />
        {currentEntry && (
          <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700/50 flex justify-between items-center">
            <span className="text-xs text-gray-400">{currentEntry.length} chars</span>
            <span className="text-xs text-green-600 dark:text-green-400">✓ Saved</span>
          </div>
        )}
      </div>

      {/* Previous entries */}
      {recentEntries.length > 0 && (
        <div>
          <button
            onClick={() => setShowPrevious(!showPrevious)}
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-warm-900 dark:hover:text-warm-100 transition-colors flex items-center gap-1"
          >
            <span>{showPrevious ? '▼' : '▶'}</span>
            <span>Previous entries ({recentEntries.length})</span>
          </button>

          {showPrevious && (
            <div className="mt-3 space-y-3 animate-slide-up">
              {recentEntries.map(({ date, text }) => (
                <div key={date} className="card p-4">
                  <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mb-2">
                    {formatDateShort(date)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
