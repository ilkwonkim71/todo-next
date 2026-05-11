"use client";

import { useState, KeyboardEvent } from "react";

interface Props {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasItems: boolean;
  allCompleted: boolean;
}

export default function TodoInput({ onAdd, onToggleAll, hasItems, allCompleted }: Props) {
  const [value, setValue] = useState("");

  const submit = () => {
    onAdd(value);
    setValue("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
      {hasItems && (
        <button
          onClick={onToggleAll}
          title="모두 완료/해제"
          className={`text-xl transition-colors ${
            allCompleted
              ? "text-gray-500 dark:text-gray-400"
              : "text-gray-300 dark:text-gray-600 hover:text-gray-500"
          }`}
        >
          ✓
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="할 일을 입력하세요..."
        className="flex-1 bg-transparent text-base outline-none placeholder-gray-400 dark:placeholder-gray-600"
        autoFocus
      />
      {value.trim() && (
        <button
          onClick={submit}
          className="text-sm text-blue-500 hover:text-blue-600 font-medium"
        >
          추가
        </button>
      )}
    </div>
  );
}
