import { Component } from '@angular/core';
import { Counter } from './counter/counter';
import { Test } from './test/test';

@Component({
  imports: [Counter, Test],
  selector: 'app-root',
  template: `<h1>Hello Angular</h1> <app-counter /> <app-test />`,
})
export class App {}
