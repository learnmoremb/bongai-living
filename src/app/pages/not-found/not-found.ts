import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section container center">
      <p class="eyebrow">404</p>
      <h1 class="headline">This page has gone to bed.</h1>
      <p class="lead">The page you’re looking for can’t be found.</p>
      <div class="cta-row center" style="margin-top:28px">
        <a class="btn btn-primary" routerLink="/">Go home</a>
        <a class="link" routerLink="/store">Visit the store</a>
      </div>
    </section>
  `,
})
export class NotFound {}
