import { Component } from '@angular/core';
import { Task } from '../task-list/task.model';
import { TaskList } from '../task-list/task-list';

@Component({
  imports: [TaskList],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  title = 'TaskFlow';
  CanDelete = false;

  tasks: Task[] = [
    { id: 1, title: 'Apprendre Angular', dueDate: '2026-11-14' },
    { id: 2, title: 'Appred', dueDate: '2026-11-15' },
  ];

  rename() {
    this.title = 'Mes tâches';
    this.CanDelete = true;
  }

  delete() {
    this.title = 'TaskFlow';
    this.CanDelete = false;
    this.tasks = [];
  }
}