import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './shared/nav';
import { Footer } from './shared/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Footer],
  template: `
    <app-nav />
    <main><router-outlet /></main>
    <app-footer />
  `,
  styles: `main { min-height: 70vh; }`,
})
export class App {}
