"use client";

import { useTodos } from "../hooks/useTodos";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";
import TodoFooter from "./TodoFooter";

export default function TodoApp() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  const allCompleted = allTodos.length > 0 && allTodos.every((t) => t.completed);

  return (
    <div className="w-full max-w-md mx-auto mt-16 px-4">
      <h1 className="text-center text-4xl font-thin text-rose-300 dark:text-rose-400 mb-8 tracking-widest">
        todos
      </h1>

      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasItems={allTodos.length > 0}
          allCompleted={allCompleted}
        />

        {todos.length > 0 ? (
          <ul>
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-gray-400 dark:text-gray-600">
            {filter === "all" ? "할 일을 추가해 보세요!" : "항목이 없습니다."}
          </p>
        )}

        {allTodos.length > 0 && (
          <TodoFooter
            activeCount={activeCount}
            completedCount={completedCount}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}
      </div>
    </div>
  );
}
