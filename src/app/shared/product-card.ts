import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product, fromPrice } from '../core/catalog';
import { RandPipe } from './rand.pipe';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, RandPipe],
  template: `
    <a class="pc card" [routerLink]="['/product', product().slug]">
      <div class="media">
        <img [src]="product().images[0]" [alt]="product().name" loading="lazy">
        @if (product().images[1]) {
          <img class="alt" [src]="product().images[1]" alt="" loading="lazy" aria-hidden="true">
        }
      </div>
      <div class="body">
        @if (product().isNew) { <span class="badge">New</span> }
        <h3>{{ product().name }}</h3>
        <p class="tag">{{ product().tagline }}</p>
        <div class="swatches" aria-label="Available finishes">
          @for (f of product().finishes.slice(0, 6); track f.id) {
            <span [style.background]="f.hex" [title]="f.name"></span>
          }
          @if (product().finishes.length > 6) { <small>+{{ product().finishes.length - 6 }}</small> }
        </div>
        <div class="foot">
          <span class="price">From {{ from() | rand }}</span>
          <span class="btn-buy">Buy</span>
        </div>
      </div>
    </a>
  `,
  styles: `
    .pc { display: flex; flex-direction: column; height: 100%; }
    .media { position: relative; aspect-ratio: 4 / 3.6; overflow: hidden; background: var(--mist); }
    .media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity .6s var(--ease), transform .9s var(--ease); }
    .media .alt { opacity: 0; }
    .pc:hover .media .alt { opacity: 1; }
    .pc:hover .media img { transform: scale(1.04); }
    .body { padding: 22px 24px 24px; display: flex; flex-direction: column; flex: 1; }
    h3 { margin: 4px 0 2px; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
    .tag { margin: 0 0 14px; color: var(--muted); font-size: 15px; }
    .swatches { display: flex; gap: 6px; align-items: center; margin-bottom: 18px; }
    .swatches span { width: 14px; height: 14px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); }
    .swatches small { color: var(--muted); font-size: 12px; }
    .foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; }
    .price { font-size: 15px; font-weight: 500; }
    .btn-buy { background: var(--link); color: #fff; border-radius: 980px; padding: 5px 16px; font-size: 14px; font-weight: 500; transition: background .2s; }
    .pc:hover .btn-buy { background: #0077ed; }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly from = computed(() => fromPrice(this.product()));
}
