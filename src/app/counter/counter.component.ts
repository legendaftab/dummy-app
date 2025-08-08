import { ChangeDetectionStrategy, Component, inject, Input, NgZone, signal } from '@angular/core';

import { InfoMessageComponent } from '../info-message/info-message.component';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
  imports: [InfoMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
  private zone = inject(NgZone);
  count = signal(0);

  get debugOutput() {
    console.log('[Counter] "debugOutput" binding re-evaluated.');
    return 'Counter Component Debug Output';
  }

  onDecrement() {
    this.count.update((prevCount) => prevCount - 1);
  }

  onIncrement() {
    this.count.update((prevCount) => prevCount + 1);
  }

  ngOnInit() {
    setTimeout(() => {
      this.count.set(0);
    }, 4000);


    this.zone.runOutsideAngular(() => {
      setTimeout(() => {
        console.log('Timer expired');
      }, 5000)

    })
  }

 @Input() user!: { name: string };
 constructor(){
  console.log('i am in counter',this.user)
 }

}
