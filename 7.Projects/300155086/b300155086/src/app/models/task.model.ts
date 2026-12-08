export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {

  id: string;
  title: string;
  description: string;
  category: string;
  priority: TaskPriority;
  date: string;
  time: string;
  completed: boolean;

}