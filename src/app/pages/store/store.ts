import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES, CategoryId, PRODUCTS, categoryName, fromPrice } from '../../core/catalog';
import { ProductCard } from '../../shared/product-card';
import { RevealDirective } from '../../shared/reveal.directive';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'new';

@Component({
  selector: 'app-store',
  imports: [RouterLink, ProductCard, RevealDirective],
  template: `
    <section class="head container">
      <h1 class="display-sm"><span>Store.</span>&ngsp;<span class="muted">The best way to buy the beds and interiors you love.</span></h1>
      <div class="help">
        <p><strong>Need help choosing?</strong></p>
        <a class="link" routerLink="/contact">Talk to a designer</a>
      </div>
    </section>

    <nav class="rail" aria-label="Categories">
      <a class="rail-item" routerLink="/store" [class.active]="!active()">
        <span class="thumb all">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>
        </span>
        <span>All</span>
      </a>
      @for (c of categories; track c.id) {
        <a class="rail-item" routerLink="/store" [queryParams]="{ c: c.id }" [class.active]="active() === c.id">
          <span class="thumb"><img [src]="c.image" [alt]="''"></span>
          <span>{{ c.name }}</span>
        </a>
      }
    </nav>

    <section class="container results">
      <div class="toolbar">
        <h2 class="title">
          {{ heading() }}
          <span class="muted count">{{ list().length }} {{ list().length === 1 ? 'piece' : 'pieces' }}</span>
        </h2>
        <label class="sort">
          <span class="sr-only">Sort by</span>
          <select class="input" [value]="sort()" (change)="sort.set($any($event.target).value)">
            <option value="featured">Featured</option>
            <option value="new">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <div class="grid">
        @for (p of list(); track p.slug) {
          <app-product-card [product]="p" reveal [revealDelay]="($index % 3) * 90" />
        } @empty {
          <p class="muted">Nothing here yet — <a class="link" routerLink="/contact">ask us for a custom piece</a></p>
        }
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container custom" reveal>
        <div>
          <p class="eyebrow">Made-to-measure</p>
          <h2 class="headline">Don’t see it? <br>We’ll build it.</h2>
          <p class="lead">Send us a picture of anything you love. We’ll quote it in your size and fabric within 24 hours.</p>
          <div class="cta-row" style="margin-top:24px">
            <a class="btn btn-primary" routerLink="/contact" [queryParams]="{ topic: 'custom' }">Request a custom quote</a>
          </div>
        </div>
        <img src="img/bed-channel-white-workshop.webp" alt="A bed being finished in the Bongai Living workshop" loading="lazy">
      </div>
    </section>
  `,
  styles: `
    .head { display: flex; justify-content: space-between; align-items: end; gap: 24px; padding-top: clamp(40px, 6vw, 72px); flex-wrap: wrap; }
    .display-sm { font-size: clamp(32px, 4.6vw, 48px); line-height: 1.08; font-weight: 600; letter-spacing: -.03em; margin: 0; max-width: 700px; }
    .display-sm span:first-child { color: var(--ink); }
    .help p { margin: 0; font-size: 14px; }
    .help .link { font-size: 14px; }

    .rail {
      display: flex; gap: 28px; overflow-x: auto; scrollbar-width: none;
      padding: 40px max(22px, (100% - var(--max)) / 2) 24px;
    }
    .rail::-webkit-scrollbar { display: none; }
    .rail-item { display: grid; justify-items: center; gap: 10px; font-size: 14px; font-weight: 500; flex: 0 0 auto; color: var(--ink-2); }
    .thumb {
      width: 92px; height: 92px; border-radius: 22px; overflow: hidden; background: var(--mist);
      display: grid; place-items: center; transition: transform .3s var(--ease), box-shadow .3s;
      box-shadow: 0 0 0 2px transparent;
    }
    .thumb img { width: 100%; height: 100%; object-fit: cover; }
    .thumb.all svg { width: 30px; height: 30px; fill: none; stroke: var(--ink); stroke-width: 1.5; }
    .rail-item:hover .thumb { transform: translateY(-3px); }
    .rail-item.active { color: var(--ink); font-weight: 600; }
    .rail-item.active .thumb { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--accent); }

    .results { padding-bottom: 96px; }
    .toolbar { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin: 24px 0 28px; flex-wrap: wrap; }
    .count { font-size: 17px; font-weight: 400; margin-left: 10px; }
    .sort select { min-height: 44px; padding: 8px 36px 8px 16px; border-radius: 980px; font-size: 16px; appearance: none;
      background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231d1d1f' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat right 14px center; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

    .custom { display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: center; }
    .custom img { border-radius: var(--radius-lg); aspect-ratio: 4 / 4; object-fit: cover; width: 100%; }

    @media (max-width: 1068px) { .grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 734px) {
      .grid { grid-template-columns: 1fr; }
      .custom { grid-template-columns: 1fr; }
      .thumb { width: 72px; height: 72px; border-radius: 18px; }
      .rail { gap: 18px; padding-top: 24px; padding-inline: 16px; }
      .head { padding-top: 28px; }
      .display-sm { font-size: 28px; }
      .display-sm .muted { display: block; font-size: 20px; margin-top: 4px; }
      .help { display: none; }
      .toolbar { margin: 8px 0 18px; }
      .title { font-size: 22px; }
      .grid { gap: 16px; }
    }
  `,
})
export class Store {
  /** Bound from the ?c= query param. */
  readonly c = input<string>();
  readonly categories = CATEGORIES;
  readonly sort = signal<Sort>('featured');

  readonly active = computed(() => {
    const c = this.c();
    return CATEGORIES.some((x) => x.id === c) ? (c as CategoryId) : null;
  });

  readonly heading = computed(() => {
    const a = this.active();
    return a ? categoryName(a) : 'All products';
  });

  readonly list = computed(() => {
    const a = this.active();
    const items = PRODUCTS.filter((p) => !a || p.category === a);
    switch (this.sort()) {
      case 'price-asc': return [...items].sort((x, y) => fromPrice(x) - fromPrice(y));
      case 'price-desc': return [...items].sort((x, y) => fromPrice(y) - fromPrice(x));
      case 'new': return [...items].sort((x, y) => Number(!!y.isNew) - Number(!!x.isNew));
      default: return items;
    }
  });
}
