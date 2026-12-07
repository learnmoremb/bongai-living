import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../core/site.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer>
      <div class="inner">
        <p class="note">
          All Bongai Living pieces are made to order in our own workshop. Prices shown are starting prices in South African Rand
          and include VAT. Final pricing is confirmed after your fabric and size selection or an on-site measure.
        </p>

        <div class="cols">
          <div>
            <h3>Shop</h3>
            <a routerLink="/store" [queryParams]="{ c: 'beds' }">Beds</a>
            <a routerLink="/store" [queryParams]="{ c: 'headboards' }">Headboards</a>
            <a routerLink="/store" [queryParams]="{ c: 'kids' }">Kids</a>
            <a routerLink="/store" [queryParams]="{ c: 'sofas' }">Sofas</a>
            <a routerLink="/store" [queryParams]="{ c: 'media-walls' }">Media Walls</a>
          </div>
          <div>
            <h3>Services</h3>
            <a routerLink="/services">Interior design</a>
            <a routerLink="/services" fragment="process">How it works</a>
            <a routerLink="/contact">Book a consultation</a>
            <a routerLink="/gallery">Our work</a>
          </div>
          <div>
            <h3>Help</h3>
            <a routerLink="/bag">Your bag</a>
            <a routerLink="/services" fragment="faq">Delivery & FAQ</a>
            <a routerLink="/contact">Get a quote</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a [href]="'tel:+' + site.whatsapp">{{ site.phoneDisplay }}</a>
            <a [href]="'mailto:' + site.email">{{ site.email }}</a>
            <span>{{ site.address }}</span>
            <span>{{ site.hours }}</span>
          </div>
        </div>

        <div class="legal">
          <span>Copyright © {{ year }} Bongai Living. All rights reserved.</span>
          <span class="social">
            <a [href]="site.instagram" target="_blank" rel="noopener">Instagram</a>
            <a [href]="site.tiktok" target="_blank" rel="noopener">TikTok</a>
            <a [href]="site.facebook" target="_blank" rel="noopener">Facebook</a>
          </span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer { background: var(--mist); color: var(--muted); font-size: 12px; line-height: 1.33; letter-spacing: -.01em; }
    .inner { width: min(980px, 100% - 44px); margin-inline: auto; padding: 24px 0 28px; }
    .note { padding-bottom: 18px; border-bottom: 1px solid var(--line); margin: 0; }
    .cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--line); }
    h3 { color: var(--ink); font-size: 12px; font-weight: 600; margin: 0 0 10px; }
    .cols a, .cols span { display: block; margin-bottom: 9px; color: var(--ink-2); }
    .cols a:hover { text-decoration: underline; }
    .legal { display: flex; justify-content: space-between; gap: 12px; padding-top: 16px; flex-wrap: wrap; }
    .social { display: flex; gap: 16px; }
    .social a { color: var(--ink-2); }
    .social a:hover { text-decoration: underline; }
    @media (max-width: 734px) {
      footer { font-size: 13px; }
      .cols { grid-template-columns: 1fr 1fr; gap: 8px 20px; }
      .cols a, .cols span { margin-bottom: 0; padding: 8px 0; }
      h3 { font-size: 14px; margin-top: 12px; }
      .legal { flex-direction: column; }
      .social a { padding: 8px 0; }
    }
  `,
})
export class Footer {
  readonly site = SITE;
  readonly year = new Date().getFullYear();
}
