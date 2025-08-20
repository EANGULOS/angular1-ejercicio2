import { Component, signal } from '@angular/core';
import { Registro } from './registro/registro';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Registro],
  template: `<app-registro>`,
 // templateUrl: './app.html',
//  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('registro-app');
}
