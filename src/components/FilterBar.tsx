import { FilterType } from '../types';

interface Props {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const LABELS: Record<FilterType, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了済み',
};

export function FilterBar({ filter, setFilter, activeCount, completedCount, onClearCompleted }: Props) {
  return (
    <div className="filter-bar">
      <span className="task-count">{activeCount} 件残り</span>

      <div className="filter-buttons">
        {(['all', 'active', 'completed'] as FilterType[]).map(f => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          完了済みを削除
        </button>
      )}
    </div>
  );
}
