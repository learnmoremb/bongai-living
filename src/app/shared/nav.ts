import { Component, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { CartService } from '../core/cart.service';
import { SITE, whatsappLink } from '../core/site.config';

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

        <ul class="links">
          @for (l of links; track l.label) {
            <li>
              <a [routerLink]="l.path" [queryParams]="l.query" routerLinkActive="active"
                 [routerLinkActiveOptions]="{ exact: true }">{{ l.label }}</a>
            </li>
          }
        </ul>

        <div class="actions">
          <a routerLink="/bag" class="icon-btn bag" [class.bump]="bump()" aria-label="Shopping bag, {{ cart.count() }} items">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"/></svg>
            @if (cart.count() > 0) { <span class="count">{{ cart.count() }}</span> }
          </a>
          <button class="icon-btn burger" type="button" (click)="open.set(!open())"
                  [attr.aria-expanded]="open()" aria-controls="mobile-menu" [attr.aria-label]="open() ? 'Close menu' : 'Open menu'">
            <span></span><span></span>
          </button>
        </div>
      </nav>
    </header>

    <!-- full-screen phone menu -->
    <div class="sheet" id="mobile-menu" [class.open]="open()" [attr.aria-hidden]="!open()" [attr.inert]="open() ? null : ''">
      <ul>
        @for (l of links; track l.label) {
          <li [style.--i]="$index">
            <a [routerLink]="l.path" [queryParams]="l.query" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
              {{ l.label }} <span aria-hidden="true">›</span>
            </a>
          </li>
        }
      </ul>
      <div class="sheet-cta">
        <a class="btn btn-accent" [href]="wa" target="_blank" rel="noopener">Chat on WhatsApp</a>
        <a class="btn btn-ghost" [href]="'tel:+' + site.whatsapp">Call {{ site.phoneDisplay }}</a>
      </div>
    </div>

    <!-- phone bottom tab bar -->
    @if (!hideTabs()) {
      <nav class="tabs" aria-label="Quick links">
        <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg><span>Home</span>
        </a>
        <a routerLink="/store" routerLinkActive="on">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 18v2m18-2v2M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/></svg><span>Shop</span>
        </a>
        <a class="wa" [href]="wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <span class="wa-dot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 9.5Z"/></svg></span><span>WhatsApp</span>
        </a>
        <a routerLink="/gallery" routerLinkActive="on">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4"/><circle cx="15" cy="8.5" r="1.5"/></svg><span>Gallery</span>
        </a>
        <a routerLink="/bag" routerLinkActive="on">
          <span class="tab-bag">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"/></svg>
            @if (cart.count() > 0) { <span class="count">{{ cart.count() }}</span> }
          </span><span>Bag</span>
        </a>
      </nav>
    }

    <!-- desktop floating WhatsApp -->
    <a class="fab" [href]="wa" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z"/></svg>
      <span>Chat with us</span>
    </a>
  `,
  styles: `
    :host { display: contents; }
    .nav {
      position: sticky; top: 0; z-index: 100; height: var(--nav-h);
      background: rgba(251, 251, 253, .82);
      backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
      border-bottom: 1px solid rgba(0, 0, 0, .08);
    }
    .nav.open { background: #fbfbfd; border-color: transparent; }
    .bar {
      width: min(1024px, 100% - 24px); margin-inline: auto; height: 100%;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .logo { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 17px; letter-spacing: -.01em; min-height: 44px; padding-inline: 4px; }
    .logo svg { width: 22px; height: 22px; }
    .links { list-style: none; display: flex; gap: clamp(14px, 2.2vw, 30px); margin: 0; padding: 0; }
    .links a { font-size: 12.5px; color: rgba(0, 0, 0, .8); transition: color .2s; letter-spacing: -.01em; padding: 12px 0; }
    .links a:hover, .links a.active { color: #000; }
    .links a.active { font-weight: 600; }
    .actions { display: flex; align-items: center; }
    .icon-btn { position: relative; width: 44px; height: 44px; display: grid; place-items: center; border: 0; background: none; padding: 0; }
    .bag svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }
    .bag.bump { animation: bump .5s var(--ease); }
    @keyframes bump { 30% { transform: scale(1.25); } 60% { transform: scale(.92); } }
    .count {
      position: absolute; top: 6px; right: 5px; min-width: 17px; height: 17px; padding: 0 4px;
      border-radius: 9px; background: var(--accent); color: #fff; font-size: 10.5px; font-weight: 700;
      display: grid; place-items: center; line-height: 1;
    }
    .burger { display: none; }
    .burger span {
      position: absolute; left: 13px; width: 18px; height: 1.6px; border-radius: 2px; background: var(--ink);
      transition: transform .3s var(--ease), top .3s var(--ease);
    }
    .burger span:first-child { top: 18px; }
    .burger span:last-child { top: 25px; }
    .open .burger span:first-child { top: 21.5px; transform: rotate(45deg); }
    .open .burger span:last-child { top: 21.5px; transform: rotate(-45deg); }

    /* phone menu sheet */
    .sheet {
      position: fixed; inset: var(--nav-h) 0 0; z-index: 99; background: #fbfbfd;
      display: none; flex-direction: column; overflow-y: auto; overscroll-behavior: contain;
      padding: 8px 28px calc(28px + env(safe-area-inset-bottom));
      opacity: 0; visibility: hidden; transition: opacity .3s var(--ease), visibility 0s linear .3s;
    }
    .sheet.open { opacity: 1; visibility: visible; transition: opacity .3s var(--ease); }
    .sheet ul { list-style: none; margin: 0; padding: 0; }
    .sheet li { opacity: 0; transform: translateY(-8px); transition: opacity .3s, transform .3s; border-bottom: 1px solid #e8e8ed; }
    .sheet.open li { opacity: 1; transform: none; transition-delay: calc(var(--i) * 25ms + 60ms); }
    .sheet li a { display: flex; justify-content: space-between; align-items: center; min-height: 56px; font-size: 22px; font-weight: 600; letter-spacing: -.02em; }
    .sheet li a span { color: var(--muted); font-weight: 400; }
    .sheet li a.active { color: var(--accent); }
    .sheet-cta { display: grid; gap: 10px; margin-top: auto; padding-top: 28px; }

    /* bottom tab bar */
    .tabs { display: none; }
    .fab {
      position: fixed; right: 24px; bottom: 24px; z-index: 90; display: flex; align-items: center; gap: 8px;
      background: #25d366; color: #fff; border-radius: 980px; padding: 12px 18px 12px 14px; font-weight: 600; font-size: 15px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, .18); transition: transform .2s var(--ease), box-shadow .2s;
    }
    .fab:hover { transform: translateY(-2px); box-shadow: 0 14px 36px rgba(0, 0, 0, .22); }
    .fab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }

    @media (max-width: 833px) {
      .links { display: none; }
      .burger { display: block; }
      .sheet { display: flex; }
    }
    @media (max-width: 734px) {
      .fab { display: none; }
      .tabs {
        position: fixed; left: 0; right: 0; bottom: 0; z-index: 95; display: grid; grid-template-columns: repeat(5, 1fr);
        background: rgba(251, 251, 253, .92); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
        border-top: 1px solid rgba(0, 0, 0, .1); padding-bottom: env(safe-area-inset-bottom);
      }
      .tabs a { display: grid; justify-items: center; align-content: center; gap: 2px; height: var(--tabs-h); font-size: 10.5px; font-weight: 500; color: var(--muted); }
      .tabs a.on { color: var(--accent); }
      .tabs svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
      .tab-bag { position: relative; display: block; height: 24px; }
      .tab-bag .count { top: -5px; right: -9px; }
      .wa { color: #128c4a !important; }
      .wa-dot { width: 40px; height: 40px; margin-top: -14px; border-radius: 50%; background: #25d366; display: grid; place-items: center; box-shadow: 0 6px 16px rgba(37, 211, 102, .45); border: 3px solid #fbfbfd; }
      .wa-dot svg { color: #fff; width: 22px; height: 22px; }
    }
  `,
})
export class Nav {
  readonly cart = inject(CartService);
  readonly site = SITE;
  readonly wa = whatsappLink('Hi Bongai Living, I would like some help with my room.');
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

  private readonly url = toSignal(
    inject(Router).events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => (e as NavigationEnd).urlAfterRedirects),
    ),
    { initialValue: '' },
  );
  /** Product pages show their own sticky "Add to Bag" bar instead of the tab bar. */
  readonly hideTabs = computed(() => this.url().startsWith('/product/'));

  constructor() {
    effect(() => {
      this.url();
      this.open.set(false);
    });
    effect(() => {
      document.body.classList.toggle('has-tabs', !this.hideTabs());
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
