import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Todo } from '../types';

interface Props {
  onAdd: (title: string, priority: Todo['priority'], dueDate?: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), priority, dueDate || undefined);
    setTitle('');
    setDueDate('');
    setPriority('medium');
    setExpanded(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') {
      setTitle('');
      setExpanded(false);
    }
  };

  const priorityLabels: Record<Todo['priority'], string> = { low: '低', medium: '中', high: '高' };

  return (
    <div className="todo-input-container" ref={containerRef}>
      <div className="todo-input-row">
        <input
          className="todo-input"
          type="text"
          placeholder="新しいタスクを追加..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setExpanded(true)}
        />
        <button className="btn-add" onClick={handleSubmit} disabled={!title.trim()}>
          追加
        </button>
      </div>
      {expanded && (
        <div className="todo-input-options">
          <div className="priority-selector">
            <span>優先度:</span>
            {(['low', 'medium', 'high'] as Todo['priority'][]).map(p => (
              <button
                key={p}
                type="button"
                className={`priority-btn priority-${p}${priority === p ? ' active' : ''}`}
                onClick={() => setPriority(p)}
              >
                {priorityLabels[p]}
              </button>
            ))}
          </div>
          <label className="date-label">
            <span>期限:</span>
            <input
              className="date-input"
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
          </label>
        </div>
      )}
    </div>
  );
}
