import { Component, computed, signal } from "@angular/core";

@Component({
    selector: 'app-counter',
    templateUrl: 'counter.html',
})

export class Counter {
    count = signal(0); // useState(0)
    double = computed(() => this.count() * 2); // useMemo

    increment() {
        this.count.update(c => c + 1); // vagy this.count.set(5)
    }
}