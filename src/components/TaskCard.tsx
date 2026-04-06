import { useState } from 'react';
import type { GrowthArea, Task } from '../types';
import { useApp } from '../App';
import { areaColors } from '../data/defaultAreas';
import { getTaskIndexForDate } from '../utils/dates';

interface TaskCardProps {
  area: GrowthArea;
}

const taskTypeBadge: Record<Task['type'], string> = {
  action: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  research: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  reflection: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
};

const taskTypeLabel: Record<Task['type'], string> = {
  action: '⚡ action',
  research: '🔎 research',
  reflection: '💭 reflect',
};

export default function TaskCard({ area }: TaskCardProps) {
  const { data, today, toggleTask } = useApp();
  const [animating, setAnimating] = useState(false);

  const colors = areaColors[area.color] || areaColors['career'];

  // Get all tasks (custom overrides base tasks)
  const allTasks = area.customTasks?.length ? area.customTasks : area.tasks;
  if (!allTasks.length) return null;

  // Pick today's task deterministically
  const taskIndex = getTaskIndexForDate(today, allTasks.length);
  const task = allTasks[taskIndex];

  // Check if completed
  const record = data.records[today];
  const isCompleted = record?.completedTasks.some(
    (t) => t.areaId === area.id && t.taskId === task.id
  ) ?? false;

  const handleToggle = () => {
    if (animating) return;
    setAnimating(true);
    toggleTask(area.id, task.id);
    setTimeout(() => setAnimating(false), 400);
  };

  return (
    <div
      className={`card border p-4 transition-all duration-300 ${
        isCompleted
          ? `${colors.bg} ${colors.border} ${colors.dark.bg} ${colors.dark.border} opacity-80`
          : 'border-gray-100 dark:border-gray-700/50 hover:border-gray-200 dark:hover:border-gray-600'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            animating ? 'scale-125' : 'scale-100'
          } ${
            isCompleted
              ? 'bg-green-500 border-green-500 shadow-sm shadow-green-200 dark:shadow-green-900'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          }`}
          aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
          aria-pressed={isCompleted}
        >
          {isCompleted && (
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-base leading-none">{area.icon}</span>
            <span className={`text-xs font-semibold ${colors.text} ${colors.dark.text}`}>
              {area.name}
            </span>
            <span className={`badge text-xs ${taskTypeBadge[task.type]}`}>
              {taskTypeLabel[task.type]}
            </span>
          </div>

          {/* Task text */}
          <p
            className={`text-sm leading-relaxed transition-all duration-300 ${
              isCompleted
                ? 'line-through text-gray-400 dark:text-gray-600'
                : 'text-gray-700 dark:text-gray-200'
            }`}
          >
            {task.text}
          </p>

          {/* Completion message */}
          {isCompleted && (
            <p className={`text-xs mt-2 font-medium ${colors.text} ${colors.dark.text}`}>
              ✓ Done for today. Well done.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
