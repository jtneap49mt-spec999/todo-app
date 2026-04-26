import { useState, useEffect, useCallback } from 'react';
import { Todo, FilterType } from '../types';

const STORAGE_KEY = 'claude-todos';

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Todo[]) : [];
  } catch {
    return [];
  }
}

export function useTodos() {
  const [allTodos, setAllTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allTodos));
  }, [allTodos]);

  const addTodo = useCallback((title: string, priority: Todo['priority'], dueDate?: string) => {
    setAllTodos(prev => [
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        completed: false,
        priority,
        createdAt: Date.now(),
        dueDate,
      },
      ...prev,
    ]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setAllTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setAllTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id: string, title: string) => {
    setAllTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, title } : t))
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setAllTodos(prev => prev.filter(t => !t.completed));
  }, []);

  const filteredTodos = allTodos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = allTodos.filter(t => !t.completed).length;
  const completedCount = allTodos.filter(t => t.completed).length;
  const totalCount = allTodos.length;

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  };
}
