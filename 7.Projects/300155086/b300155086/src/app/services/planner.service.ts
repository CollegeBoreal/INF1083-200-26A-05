import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import { ApplicationSettings } from '@nativescript/core';

import {
  Task,
  TaskPriority
} from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class PlannerService {

  private storageKey = 'aura_tasks';

  tasks = signal<Task[]>(this.loadTasks());

  selectedDate = signal(this.getDateKey(new Date()));

  // FORMAT DATE

  getDateKey(date: Date): string {

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }

  // SELECTED DATE

  selectDate(date: string): void {

    this.selectedDate.set(date);

  }

  // TASKS FOR SELECTED DATE

  selectedTasks = computed(() => {

    return this.tasks()
      .filter(task =>
        task.date === this.selectedDate()
      )
      .sort((a, b) =>
        a.time.localeCompare(b.time)
      );

  });

  // TODAY'S TASKS

  todayTasks = computed(() => {

    const today = this.getDateKey(new Date());

    return this.tasks().filter(
      task => task.date === today
    );

  });

  // COMPLETED TASKS

  completedToday = computed(() => {

    return this.todayTasks().filter(
      task => task.completed
    ).length;

  });

  // DAILY PROGRESS

  dailyProgress = computed(() => {

    const total = this.todayTasks().length;

    if (total === 0) return 0;

    return Math.round(
      this.completedToday() / total * 100
    );

  });

  // SELECTED DATE PROGRESS

  selectedProgress = computed(() => {

    const tasks = this.selectedTasks();

    if (tasks.length === 0) return 0;

    const completed = tasks.filter(
      task => task.completed
    ).length;

    return Math.round(
      completed / tasks.length * 100
    );

  });

  // ADD TASK

  addTask(
    title: string,
    description: string,
    category: string,
    priority: TaskPriority,
    date: string,
    time: string
  ): boolean {

    if (!title.trim()) return false;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return false;
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      return false;
    }

    const task: Task = {

      id: Date.now().toString() +
          Math.random().toString(36).slice(2, 8),

      title: title.trim(),

      description: description.trim(),

      category,

      priority,

      date,

      time,

      completed: false

    };

    this.tasks.update(items => [
      ...items,
      task
    ]);

    this.saveTasks();

    return true;

  }

  // COMPLETE TASK

  toggleTask(id: string): void {

    this.tasks.update(items =>

      items.map(task =>

        task.id === id
          ? {
              ...task,
              completed: !task.completed
            }
          : task

      )

    );

    this.saveTasks();

  }

  // DELETE TASK

  deleteTask(id: string): void {

    this.tasks.update(items =>

      items.filter(task => task.id !== id)

    );

    this.saveTasks();

  }

  // SAVE TASKS

  private saveTasks(): void {

    ApplicationSettings.setString(
      this.storageKey,
      JSON.stringify(this.tasks())
    );

  }

  // LOAD TASKS

  private loadTasks(): Task[] {

    try {

      const data = ApplicationSettings.getString(
        this.storageKey,
        '[]'
      );

      const parsed = JSON.parse(data);

      return Array.isArray(parsed)
        ? parsed
        : [];

    } catch {

      return [];

    }

  }

}