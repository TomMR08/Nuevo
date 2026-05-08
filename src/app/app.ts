import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="background-color: #FFFFFF !important; min-height: 100vh; width: 100%;">
      <router-outlet></router-outlet>
      <div style="position: fixed; bottom: 10px; left: 10px; color: red; font-weight: bold; z-index: 9999;">
        MODO DEBUG: APP ROOT CARGADO
      </div>
    </div>
  `
})
export class App {
  constructor() { }
  protected readonly title = signal('tmr-frontend');
}
