import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'todos', loadComponent: () => import('./pages/todos/todos').then(m => m.Todos) },
  { path: 'todos/:id', loadComponent: () => import('./pages/todo-detail/todo-detail').then(m => m.TodoDetail) },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: '**', component: NotFound }
];
