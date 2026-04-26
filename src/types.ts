export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  dueDate?: string;
}

export type FilterType = 'all' | 'active' | 'completed';
