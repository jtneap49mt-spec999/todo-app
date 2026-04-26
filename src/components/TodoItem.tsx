import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false;
  const [year, month, day] = dueDate.split('-').map(Number);
  const due = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

const PRIORITY_LABELS: Record<Todo['priority'], string> = { low: '低', medium: '中', high: '高' };

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commitEdit = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.title) {
      onEdit(todo.id, trimmed);
    } else {
      setEditValue(todo.title);
    }
    setEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') {
      setEditValue(todo.title);
      setEditing(false);
    }
  };

  const overdue = isOverdue(todo.dueDate);

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <button
        className="todo-checkbox"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
      >
        {todo.completed && (
          <svg viewBox="0 0 20 20" fill="currentColor" width="12" height="12">
            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
          </svg>
        )}
      </button>

      <span
        className={`priority-dot priority-${todo.priority}`}
        title={`優先度: ${PRIORITY_LABELS[todo.priority]}`}
      />

      <div className="todo-content">
        {editing ? (
          <input
            ref={inputRef}
            className="todo-edit-input"
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span
            className="todo-title"
            onDoubleClick={() => !todo.completed && setEditing(true)}
            title="ダブルクリックで編集"
          >
            {todo.title}
          </span>
        )}
        {todo.dueDate && (
          <span className={`todo-due${overdue && !todo.completed ? ' overdue' : ''}`}>
            {overdue && !todo.completed ? '⚠ 期限切れ: ' : '期限: '}
            {todo.dueDate}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {!todo.completed && (
          <button
            className="btn-icon btn-edit"
            onClick={() => setEditing(true)}
            aria-label="編集"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
        )}
        <button
          className="btn-icon btn-delete"
          onClick={() => onDelete(todo.id)}
          aria-label="削除"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}
