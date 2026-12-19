import { Component, signal, computed } from '@angular/core';
import { Task as TaskItem } from '../../task-list/task.model';
import { TaskList } from '../../task-list/task-list';

@Component({
  selector: 'app-task',
  imports: [TaskList],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task {
  private nextId = 3;
  title = 'task';
  canDelete = false;
  tasks = signal<TaskItem[]>([
    { id: 1, title: 'Apprendre Angular', dueDate: '2026-11-14' },
    { id: 2, title: 'Appred', dueDate: '2026-11-15' },
  ]);
  count = computed(() => this.tasks().length);

  rename() { this.title = 'Renamed Task'; this.canDelete = true; }
  delete() { this.title = ''; this.canDelete = false; }
  add(task: TaskItem) { this.tasks.update(items => [...items, task]); }
  clear() { this.tasks.set([]); }
  addTask() {
    const title = this.tasks().length % 2 === 0 ? 'Court' : 'Tache super longue';
    this.add({ id: this.nextId++, title, dueDate: new Date().toISOString() });
    this.title = '';
  }
  deleteAllTask() { this.clear(); this.nextId = 1; }
}
