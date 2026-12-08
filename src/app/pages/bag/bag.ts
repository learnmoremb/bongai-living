import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { whatsappLink } from '../../core/site.config';

@Component({
  selector: 'app-bag',
  imports: [RouterLink],
  template: `
    <section class="container-narrow page">
      @if (cart.lines().length) {
        <header class="head">
          <h1 class="headline">Review your bag.</h1>
          <p class="lead">Every piece is made to order. Send us your selection and our team will reply with a quote.</p>
          <a class="btn btn-accent" [href]="checkout()" target="_blank" rel="noopener">Request a quote on WhatsApp</a>
        </header>

        <ul class="lines">
          @for (l of cart.lines(); track l.key) {
            <li class="line">
              <a [routerLink]="['/product', l.slug]" class="thumb"><img [src]="l.image" [alt]="l.name"></a>
              <div class="info">
                <div class="top">
                  <h2><a [routerLink]="['/product', l.slug]">{{ l.name }} — {{ l.size }}</a></h2>
                  <div class="qty">
                    <button type="button" (click)="cart.setQty(l.key, l.qty - 1)" aria-label="Decrease quantity">−</button>
                    <span>{{ l.qty }}</span>
                    <button type="button" (click)="cart.setQty(l.key, l.qty + 1)" aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <p class="muted meta">{{ l.finish }}</p>
                @for (a of l.addons; track a) { <p class="muted meta">+ {{ a }}</p> }
                <button type="button" class="remove" (click)="cart.remove(l.key)">Remove</button>
              </div>
            </li>
          }
        </ul>

        <div class="totals">
          <div class="grand"><span>Items</span><span>{{ cart.count() }}</span></div>
          <p class="muted small">Pricing and delivery are quoted on confirmation. A deposit starts production; the balance is due on delivery.</p>
          <div class="cta-row end">
            <a class="link" routerLink="/store">Continue shopping</a>
            <a class="btn btn-accent" [href]="checkout()" target="_blank" rel="noopener">Request a quote on WhatsApp</a>
          </div>
        </div>
      } @else {
        <div class="empty center">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"/></svg>
          <h1 class="headline">Your bag is empty.</h1>
          <p class="lead">Find a bed, headboard or sofa you love and build it your way.</p>
          <div class="cta-row center" style="margin-top:28px">
            <a class="btn btn-primary" routerLink="/store">Visit the store</a>
            <a class="link" routerLink="/contact">Talk to a designer</a>
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    .page { padding-block: clamp(48px, 7vw, 88px) 96px; }
    .head { text-align: center; padding-bottom: 40px; border-bottom: 1px solid var(--line); }
    .head .btn { margin-top: 24px; min-width: 280px; }
    .lines { list-style: none; margin: 0; padding: 0; }
    .line { display: grid; grid-template-columns: 180px 1fr; gap: 32px; padding: 40px 0; border-bottom: 1px solid var(--line); }
    .thumb { border-radius: var(--radius); overflow: hidden; aspect-ratio: 1; background: var(--mist); }
    .thumb img { width: 100%; height: 100%; object-fit: cover; }
    .top { display: grid; grid-template-columns: 1fr auto; gap: 24px; align-items: start; }
    h2 { margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
    .meta { margin: 6px 0 0; font-size: 15px; }
    .remove { margin-top: 6px; padding: 12px 0; min-height: 44px; border: 0; background: none; color: var(--link); font-size: 15px; }
    .remove:hover { text-decoration: underline; }
    .qty { display: flex; align-items: center; justify-self: start; width: max-content; border: 1px solid var(--line); border-radius: 980px; }
    .qty button { width: 44px; height: 44px; background: none; border: 0; font-size: 20px; }
    .qty span { min-width: 18px; text-align: center; font-weight: 600; font-size: 15px; }
    .totals { margin-left: auto; max-width: 520px; padding-top: 32px; }
    .totals > div { display: flex; justify-content: space-between; padding: 8px 0; }
    .grand { border-top: 1px solid var(--line); margin-top: 8px; padding-top: 18px !important; font-size: 24px; font-weight: 600; }
    .small { font-size: 13px; }
    .end { justify-content: flex-end; margin-top: 20px; }
    .empty svg { width: 64px; height: 64px; margin: 0 auto 20px; fill: none; stroke: var(--muted); stroke-width: 1.2; }
    @media (max-width: 734px) {
      .line { grid-template-columns: 96px 1fr; gap: 18px; }
      .top { grid-template-columns: 1fr; gap: 10px; }
      h2 { font-size: 19px; }
      .head .btn { min-width: 0; width: 100%; }
      .line { padding: 24px 0; }
      .end { flex-direction: column-reverse; align-items: stretch; text-align: center; }
      .end .link { justify-content: center; }
      .grand { font-size: 21px; }
    }
  `,
})
export class Bag {
  readonly cart = inject(CartService);

  readonly checkout = computed(() => {
    const lines = this.cart.lines().map((l, i) => {
      const extras = l.addons.length ? ` + ${l.addons.join(', ')}` : '';
      return `${i + 1}. ${l.qty} × ${l.name} (${l.size}, ${l.finish})${extras}`;
    });
    return whatsappLink(
      ['Hi Bongai Living, I would like a quote for:', '', ...lines].join('\n'),
    );
  });
}
