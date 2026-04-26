import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { FilterBar } from './components/FilterBar';
import './App.css';

export default function App() {
  const {
    todos,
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
  } = useTodos();

  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="app">
      <div className="card">
        <header className="app-header">
          <h1>TODO</h1>
          <p className="subtitle">タスクを管理しましょう</p>
        </header>

        {totalCount > 0 && (
          <div className="progress-section">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="progress-label">{completedCount} / {totalCount} 完了</div>
          </div>
        )}

        <TodoInput onAdd={addTodo} />

        {totalCount === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>タスクを追加してはじめましょう</p>
          </div>
        ) : (
          <>
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </>
        )}
      </div>
    </div>
  );
}
