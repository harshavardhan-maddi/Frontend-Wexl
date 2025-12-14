import { Component } from '@angular/core';
import { MyFeatureComponent } from './my-feature/my-feature';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MyFeatureComponent],
  template: `
    <app-my-feature></app-my-feature>
  `,
})
export class AppComponent {
  title = 'voice-agent';
}
