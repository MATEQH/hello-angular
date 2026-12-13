import { Component } from '@angular/core';
import { Counter } from './counter/counter';

@Component({
  imports: [Counter],
  selector: 'app-root',
  template: `<h1>Hello Angular</h1> <app-counter />`,
})
export class App {
  
}
