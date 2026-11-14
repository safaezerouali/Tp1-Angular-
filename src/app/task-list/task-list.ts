import { Component, input } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Task } from './task.model';
import { ClrPipe } from '../Pipes/clr-pipe';

@Component({
  imports: [UpperCasePipe, DatePipe, ClrPipe],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input<Task[]>([]);
}