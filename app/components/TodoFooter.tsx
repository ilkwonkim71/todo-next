"use client";

import type { FilterType } from "../types/todo";

interface Props {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "전체", value: "all" },
  { label: "진행중", value: "active" },
  { label: "완료", value: "completed" },
];

export default function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500 dark:text-gray-500 border-t border-gray-100 dark:border-gray-800">
      <span>{activeCount}개 남음</span>

      <div className="flex gap-1">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-2 py-1 rounded transition-colors ${
              filter === value
                ? "border border-blue-400 text-blue-500"
                : "hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="hover:text-red-400 transition-colors"
        >
          완료 삭제
        </button>
      ) : (
        <span className="invisible">완료 삭제</span>
      )}
    </div>
  );
}
