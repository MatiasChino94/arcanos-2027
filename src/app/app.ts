import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderBar } from './components/header-bar/header-bar';

@Component({
  selector: 'app-root',
  imports: [HeaderBar, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly router = inject(Router);
}
