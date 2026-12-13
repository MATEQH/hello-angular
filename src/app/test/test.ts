import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

interface User {
  name: string;
}

interface Item {
  id: number;
  title: string;
}

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-test',
  styleUrl: './test.css',
  templateUrl: './test.html',
})
export class Test {
  user = signal<User | null>({ name: 'Matthew' });

  items = signal<Item[]>([
    { id: 1, title: 'Item 1' },
    { id: 2, title: 'Item 2' },
    { id: 3, title: 'Item 3' },
  ]);

  avatarUrl = signal('https://i.pravatar.cc/100');

  isActive = signal(true);

  typedText = signal('');

  onType(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.typedText.set(value);
  }
}
