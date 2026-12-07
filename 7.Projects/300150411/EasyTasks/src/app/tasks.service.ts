import { Injectable, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

export interface StudentTask {
  id: string;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly storageKey = 'easytasks.tasks.v1';
  readonly tasks = signal<StudentTask[]>(this.readTasks());

  addTask(title: string): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    this.save([
      { id: `${Date.now()}-${Math.random()}`, title: cleanTitle, completed: false },
      ...this.tasks(),
    ]);
  }

  toggleTask(id: string): void {
    this.save(this.tasks().map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ));
  }

  removeTask(id: string): void {
    this.save(this.tasks().filter(task => task.id !== id));
  }

  private save(tasks: StudentTask[]): void {
    this.tasks.set(tasks);
    ApplicationSettings.setString(this.storageKey, JSON.stringify(tasks));
  }

  private readTasks(): StudentTask[] {
    try {
      const stored = ApplicationSettings.getString(this.storageKey, '[]');
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item): item is StudentTask =>
        !!item && typeof item.id === 'string' &&
        typeof item.title === 'string' && typeof item.completed === 'boolean',
      );
    } catch {
      return [];
    }
  }
}
