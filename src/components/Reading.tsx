import { useState } from 'react';
import { readingList } from '../data/reading';
import type { ReadingSection } from '../types';

function SectionAccordion({ section }: { section: ReadingSection }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{section.icon}</span>
          <span className="font-semibold text-warm-900 dark:text-warm-100">{section.areaName}</span>
          <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs">
            {section.items.length}
          </span>
        </div>
        <span className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>

      {open && (
        <div className="divide-y divide-gray-50 dark:divide-gray-700/50 px-4 pb-4">
          {section.items.map((item, i) => (
            <div key={i} className="py-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-warm-900 dark:text-warm-100 text-sm">
                      {item.title}
                    </span>
                    {item.isFree && (
                      <span className="badge bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs">
                        Free
                      </span>
                    )}
                  </div>
                  {item.author && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{item.author}</p>
                  )}
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium mt-0.5"
                    aria-label={`Open ${item.title}`}
                  >
                    →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Reading() {
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all'
    ? readingList
    : readingList.filter((s) => s.areaId === filter);

  return (
    <div className="page-container space-y-5">
      <div>
        <h1 className="section-title">Reading & Resources</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Curated, not comprehensive. Every item here earns its place.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setFilter('all')}
          className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            filter === 'all'
              ? 'bg-warm-900 dark:bg-warm-100 text-white dark:text-warm-900'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          All
        </button>
        {readingList.map((section) => (
          <button
            key={section.areaId}
            onClick={() => setFilter(section.areaId)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
              filter === section.areaId
                ? 'bg-warm-900 dark:bg-warm-100 text-white dark:text-warm-900'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {section.icon} {section.areaName}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {filtered.map((section) => (
          <SectionAccordion key={section.areaId} section={section} />
        ))}
      </div>

      <div className="text-center py-4">
        <p className="text-xs text-gray-400 dark:text-gray-500 italic">
          Not affiliated with any of these resources. Just things that are genuinely worth your time.
        </p>
      </div>
    </div>
  );
}
