import { Component, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { CartService } from '../core/cart.service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav" [class.open]="open()">
      <nav class="bar" aria-label="Main">
        <a routerLink="/" class="logo" aria-label="Bongai Living home">
          <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 14h14a9 9 0 0 1 0 18H20V14Zm0 18h17a9 9 0 0 1 0 18H20V32Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>
          <span>Bongai Living</span>
        </a>

        <ul class="links" id="nav-links">
          @for (l of links; track l.label) {
            <li [style.--i]="$index">
              <a [routerLink]="l.path" [queryParams]="l.query" routerLinkActive="active"
                 [routerLinkActiveOptions]="{ exact: true }">{{ l.label }}</a>
            </li>
          }
        </ul>

        <div class="actions">
          <a routerLink="/bag" class="bag" [class.bump]="bump()" aria-label="Shopping bag, {{ cart.count() }} items">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
            @if (cart.count() > 0) { <span class="count">{{ cart.count() }}</span> }
          </a>
          <button class="burger" type="button" (click)="open.set(!open())"
                  [attr.aria-expanded]="open()" aria-controls="nav-links" aria-label="Menu">
            <span></span><span></span>
          </button>
        </div>
      </nav>
    </header>
    <div class="scrim" (click)="open.set(false)"></div>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 100; display: block; }
    .nav {
      height: var(--nav-h);
      background: rgba(251, 251, 253, .8);
      backdrop-filter: saturate(180%) blur(20px);
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      border-bottom: 1px solid rgba(0, 0, 0, .08);
      position: relative; z-index: 2;
    }
    .bar {
      width: min(1024px, 100% - 32px); margin-inline: auto; height: 100%;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .logo { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
    .logo svg { width: 22px; height: 22px; }
    .links { list-style: none; display: flex; gap: clamp(14px, 2.4vw, 32px); margin: 0; padding: 0; }
    .links a { font-size: 12.5px; color: rgba(0, 0, 0, .8); transition: color .2s; letter-spacing: -.01em; }
    .links a:hover, .links a.active { color: #000; }
    .links a.active { font-weight: 600; }
    .actions { display: flex; align-items: center; gap: 6px; }
    .bag { position: relative; width: 36px; height: 36px; display: grid; place-items: center; opacity: .85; }
    .bag:hover { opacity: 1; }
    .bag svg { width: 20px; height: 20px; }
    .bag.bump { animation: bump .5s var(--ease); }
    @keyframes bump { 30% { transform: scale(1.25); } 60% { transform: scale(.92); } }
    .count {
      position: absolute; top: 3px; right: 1px; min-width: 16px; height: 16px; padding: 0 4px;
      border-radius: 8px; background: var(--ink); color: #fff; font-size: 10px; font-weight: 600;
      display: grid; place-items: center;
    }
    .burger { display: none; width: 36px; height: 36px; border: 0; background: none; position: relative; }
    .burger span {
      position: absolute; left: 10px; width: 17px; height: 1.5px; background: var(--ink);
      transition: transform .3s var(--ease), top .3s var(--ease);
    }
    .burger span:first-child { top: 14px; }
    .burger span:last-child { top: 21px; }
    .open .burger span:first-child { top: 17.5px; transform: rotate(45deg); }
    .open .burger span:last-child { top: 17.5px; transform: rotate(-45deg); }
    .scrim { display: none; }

    @media (max-width: 833px) {
      .burger { display: block; }
      .links {
        position: absolute; top: var(--nav-h); left: 0; right: 0;
        flex-direction: column; gap: 0; padding: 12px 40px 40px;
        background: rgba(251, 251, 253, .97);
        backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
        height: 0; overflow: hidden; visibility: hidden; padding-block: 0;
        transition: height .45s var(--ease), visibility 0s linear .45s, padding .45s var(--ease);
      }
      .open .links {
        height: calc(100dvh - var(--nav-h)); visibility: visible; padding-block: 16px 40px;
        transition: height .45s var(--ease), padding .45s var(--ease);
      }
      .links li { opacity: 0; transform: translateY(-8px); transition: opacity .3s, transform .3s; }
      .open .links li { opacity: 1; transform: none; transition-delay: calc(var(--i) * 30ms + 100ms); }
      .links a { display: block; padding: 10px 0; font-size: 28px; font-weight: 600; color: var(--ink); }
      .links a.active { color: var(--accent); }
      .open + .scrim { display: block; position: fixed; inset: 0; z-index: 1; }
    }
  `,
})
export class Nav {
  readonly cart = inject(CartService);
  readonly open = signal(false);
  readonly bump = signal(false);

  readonly links = [
    { label: 'Store', path: '/store', query: undefined },
    { label: 'Beds', path: '/store', query: { c: 'beds' } },
    { label: 'Headboards', path: '/store', query: { c: 'headboards' } },
    { label: 'Kids', path: '/store', query: { c: 'kids' } },
    { label: 'Sofas', path: '/store', query: { c: 'sofas' } },
    { label: 'Media Walls', path: '/store', query: { c: 'media-walls' } },
    { label: 'Services', path: '/services', query: undefined },
    { label: 'Gallery', path: '/gallery', query: undefined },
    { label: 'Contact', path: '/contact', query: undefined },
  ];

  private readonly nav = toSignal(inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd)));

  constructor() {
    effect(() => {
      this.nav();
      this.open.set(false);
    });
    let first = true;
    effect(() => {
      this.cart.pulse();
      if (first) { first = false; return; }
      this.bump.set(false);
      requestAnimationFrame(() => this.bump.set(true));
    });
    effect(() => {
      document.body.style.overflow = this.open() ? 'hidden' : '';
    });
  }
}
