import { Routes } from '@angular/router';
import { Task } from './components/task/task';
import { About } from './components/about/about';
import { Home } from './components/home/home';
import { Courses } from './components/courses/courses';
import { Catalogue } from './components/catalogue/catalogue';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'task', component: Task },
  { path: 'about', component: About },
  { path: 'courses', component: Courses },
  { path: 'catalogue', component: Catalogue },
];